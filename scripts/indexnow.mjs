// IndexNow: depois de cada publicação, avisa o Bing (e os demais buscadores que usam IndexNow,
// como Yandex, Seznam e Naver) de todas as páginas do sitemap. O Bing alimenta ChatGPT e Copilot.
// Uso: node scripts/indexnow.mjs <url-do-site> [pasta-da-chave]
// A chave é o arquivo <32 caracteres hex>.txt (pode ter um prefixo com hífen) publicado na raiz do site.
// Nunca derruba a publicação: só informa o resultado.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.argv[2] || '').replace(/\/$/, '');
const pasta = process.argv[3] || 'public';
if (!/^https:\/\//.test(base)) { console.log('IndexNow: informe a URL do site (https://...)'); process.exit(0); }
const arquivo = readdirSync(pasta).find((f) => /^(?:[a-z0-9-]+-)?[0-9a-f]{32}\.txt$/i.test(f));
if (!arquivo) { console.log(`IndexNow: chave não encontrada em ${pasta}/`); process.exit(0); }
const key = readFileSync(join(pasta, arquivo), 'utf8').trim();
const host = new URL(base).host;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function texto(u) {
  for (let i = 0; i < 6; i++) {
    try { const r = await fetch(u, { headers: { 'cache-control': 'no-cache' } }); if (r.ok) return await r.text(); } catch {}
    await espera(15000);
  }
  return '';
}
async function enderecos(u, vistos = new Set()) {
  if (vistos.has(u)) return []; vistos.add(u);
  const x = await texto(u); const out = [];
  for (const m of x.matchAll(/<sitemap>\s*<loc>\s*([^<\s]+)\s*<\/loc>/g)) out.push(...await enderecos(m[1], vistos));
  for (const m of x.matchAll(/<url>\s*<loc>\s*([^<\s]+)\s*<\/loc>/g)) out.push(m[1]);
  return out;
}

// a chave precisa estar no ar antes do aviso
const noAr = (await texto(`${base}/${arquivo}`)).trim();
if (noAr !== key) { console.log(`IndexNow: a chave ${base}/${arquivo} ainda não está no ar; aviso adiado para a próxima publicação.`); process.exit(0); }

let urls = [];
for (const s of ['sitemap-index.xml', 'sitemap.xml']) { urls = await enderecos(`${base}/${s}`); if (urls.length) break; }
urls = [...new Set(urls.map((u) => u.replace(/&amp;/g, '&')).filter((u) => { try { return new URL(u).host === host; } catch { return false; } }))].slice(0, 10000);
if (!urls.length) { console.log('IndexNow: nenhum endereço no sitemap.'); process.exit(0); }

const corpo = { host, key, keyLocation: `${base}/${arquivo}`, urlList: urls };
try {
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify(corpo) });
  const sig = { 200: 'recebido', 202: 'recebido (chave em validação)', 400: 'pedido inválido', 403: 'chave não aceita', 422: 'endereços fora do domínio', 429: 'muitos avisos, tentar depois' };
  console.log(`IndexNow: ${urls.length} endereços enviados · resposta ${r.status} (${sig[r.status] || 'ver documentação'})`);
} catch (e) { console.log('IndexNow: falha de rede ao avisar:', e.message); }
