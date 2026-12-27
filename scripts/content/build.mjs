// Conteúdo do viviroque.com.br. Texto em primeira pessoa (o site é de uma pessoa); FAQ em terceira pessoa para quem cita.
// Marcadores <!-- REVISAR --> ficam só aqui e em src/content-pages: itens que a Viviane precisa confirmar. A página publicada sai sem comentários (src/pages/[...slug].astro).
import { SITE } from '../../src/data/site.mjs';
import { esc, faq, crumbLd, crumbHtml, wa, writePage, finish, pageUrl } from './lib.mjs';

const PERSON_ID = SITE.url + '/#viviane-roque';
const RBE_ID = 'https://roquebusinessevolution.com/#org';
const SITE_ID = SITE.url + '/#website';
const OG = (n) => `/og/${n}.jpg`;
const WA_DEFAULT = SITE.wa.text;

const person = () => ({
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Viviane Roque',
  alternateName: 'Vivi Roque',
  url: SITE.url + '/',
  image: SITE.url + '/img/viviane-roque-retrato.png',
  jobTitle: 'Fundadora',
  description: 'Especialista em transformação digital, desenvolvimento de sistemas e aplicativos e inteligência artificial. Fundadora da Roque Business Evolution e do Aurora Premium.',
  sameAs: [SITE.linkedin, SITE.instagram],
  knowsAbout: ['Transformação digital', 'Desenvolvimento de sistemas', 'Desenvolvimento de aplicativos', 'Inteligência artificial para empresas', 'Automação de processos', 'Governança e PMO', 'Gestão de projetos', 'Mentoria para líderes e empresários', 'Sistemas de agendamento e gestão'],
  worksFor: { '@type': 'Organization', '@id': RBE_ID, name: 'Roque Business Evolution', url: SITE.rbe },
  hasCredential: ['PMP', 'SAFe Agilist', 'PSM', 'Six Sigma Master Black Belt'].map((n) => ({ '@type': 'EducationalOccupationalCredential', name: n, credentialCategory: 'certification' })),
  alumniOf: [
    { '@type': 'EducationalOrganization', name: 'Columbia University' },
    { '@type': 'EducationalOrganization', name: 'Massachusetts Institute of Technology (MIT)' },
    { '@type': 'EducationalOrganization', name: 'FIA Business School' },
  ],
});
// Referência curta à pessoa, com o nome junto: quem lê só esta página sabe de quem se trata.
const PERSON_REF = { '@type': 'Person', '@id': PERSON_ID, name: 'Viviane Roque', url: SITE.url + '/quem-sou/' };
const website = () => ({ '@type': 'WebSite', '@id': SITE_ID, url: SITE.url + '/', name: 'Viviane Roque', alternateName: 'Vivi Roque', inLanguage: 'pt-BR', publisher: { '@id': PERSON_ID } });
// dateModified com hora e fuso: só com a data, o Google marca "valor de datetime inválido" na Página de perfil.
const profile = (p, name, modified = '2026-12-27T12:00:00-03:00') => ({ '@type': 'ProfilePage', '@id': pageUrl(p) + '#profile', url: pageUrl(p), name, inLanguage: 'pt-BR', isPartOf: { '@id': SITE_ID }, mainEntity: { '@id': PERSON_ID }, dateModified: modified });
const webpage = (p, name, extra = {}) => ({ '@type': 'WebPage', '@id': pageUrl(p) + '#page', url: pageUrl(p), name, inLanguage: 'pt-BR', isPartOf: { '@id': SITE_ID }, about: PERSON_REF, ...extra });

const cta = (text = 'Falar no WhatsApp', msg = WA_DEFAULT) => `<a class="btn" href="${wa(msg)}" rel="noopener">${text}</a>`;

const BUILD = `<div class="build">
<div class="big"><h3>Roque Business Evolution</h3><p>Agência de IA, criação de sites, desenvolvimento de software e transformação digital para empresas que querem evoluir. Fundei a Roque para levar a tecnologia que sustenta grandes operações a quem empreende.</p><p><a class="more" href="https://roquebusinessevolution.com/">Conhecer a Roque Business Evolution</a></p></div>
<div class="mid"><h3>Aurora Premium</h3><p>Sistema de agendamento e gestão para salões, barbearias, clínicas, spas e pet shops.</p><p><a class="more" href="https://aurorapremium.com/">Conhecer o Aurora Premium</a></p></div>
<div class="sm"><h3>EngageBot</h3><p>Atendimento com IA no WhatsApp e no site.</p><p><a class="more" href="https://engagebot.com.br/">Conhecer o EngageBot</a></p></div>
</div>`;

// ------------------------------------------------------------------ linha do tempo (1998 a 2025)
// A linha do tempo vai de 1998 até hoje. Os anos intermediários e o do EngageBot seguem sem ano até a Viviane confirmar.
const ENGAGEBOT = 'https://engagebot.com.br/';
const MARCOS = [
  { when: '1998', who: 'BCP, depois Claro', text: 'Comecei em tecnologia em 1998, na BCP, que depois se tornou a Claro. Naquele tempo só existia telefonia analógica, e meu trabalho era estruturar operações digitais. Acompanhei a evolução das redes até o 4G.' },
  { when: 'Ernst & Young', who: 'Bancos e bandeiras de cartão', text: 'Na Ernst & Young, trabalhei na estrutura financeira de bancos e bandeiras de cartão. É um tipo de operação em que cada processo precisa funcionar todos os dias.' },
  { when: 'NEC', who: 'Telecom e as arenas da Copa de 2014', text: 'Na NEC, colaborei na expansão de clientes, em telecomunicações e novas tecnologias. Atuei no PMO da Arena Fonte Nova, para a Copa de 2014, e como advisor na Arena Pernambuco.' },
  { when: 'Roque', who: 'Roque Business Evolution', html: 'Fundei a <a href="https://roquebusinessevolution.com/">Roque Business Evolution</a> para levar tecnologia, inteligência e transformação digital ao pequeno e médio empreendedor, gerando emprego e prosperidade. Por ela, passei por manufatura, pelos lançamentos de Google e Apple e pelo desenvolvimento de sistemas para municípios.' },
  { when: '2025', who: 'Aurora Premium', html: 'Em 2025, lancei o <a href="https://aurorapremium.com/">Aurora Premium</a>, sistema de agendamento e gestão para salões, barbearias, clínicas, spas e pet shops. É a tecnologia de grande empresa organizada para o dia a dia de quem atende cliente com hora marcada.' },
  { when: 'EngageBot', who: 'Atendimento com IA', html: `Criei o <a href="${ENGAGEBOT}">EngageBot</a>, atendimento com inteligência artificial no WhatsApp e no site: ele responde clientes, aprende com o conteúdo da empresa e organiza as conversas em um só lugar.` },
  { when: 'Hoje', who: 'Agência de IA', html: 'Hoje, a <a href="https://roquebusinessevolution.com/agentes-de-ia-para-empresas/">Roque Business Evolution é uma agência de IA</a> (AgencyAI): agentes de inteligência artificial, automação de processos, sites com SEO e software sob medida, junto com os produtos Aurora Premium e EngageBot.' },
];
const timeline = `<ol class="tl pre" data-tl style="--n:${MARCOS.length}">
${MARCOS.map((m, i) => `<li${i === 0 ? ' class="open"' : ''} style="--i:${i}"><button type="button" class="tl-btn" aria-expanded="${i === 0}" aria-controls="tl-p${i + 1}"><span class="tl-dot" aria-hidden="true"></span> <span class="tl-when">${esc(m.when)}</span> <span class="tl-who">${esc(m.who)}</span></button><div class="tl-panel" id="tl-p${i + 1}"><p>${m.html || esc(m.text)}</p></div></li>`).join('\n')}
</ol>`;
const TL_JS = `
(function () {
  var tl = document.querySelector('[data-tl]'); if (!tl) return;
  var items = [].slice.call(tl.querySelectorAll('li')), btns = items.map(function (li) { return li.querySelector('.tl-btn'); });
  var wide = function () { return window.matchMedia('(min-width: 960px)').matches; };
  function open(i, toggle) {
    items.forEach(function (li, j) {
      var on = j === i && !(toggle && li.classList.contains('open') && !wide());
      li.classList.toggle('open', on); btns[j].setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }
  btns.forEach(function (b, i) {
    b.addEventListener('click', function () { open(i, true); });
    b.addEventListener('keydown', function (e) {
      var k = e.key, n = btns.length, t = -1;
      if (k === 'ArrowRight' || k === 'ArrowDown') t = (i + 1) % n; else if (k === 'ArrowLeft' || k === 'ArrowUp') t = (i - 1 + n) % n; else if (k === 'Home') t = 0; else if (k === 'End') t = n - 1;
      if (t > -1) { e.preventDefault(); btns[t].focus(); }
    });
  });
  // o fio dourado se desenha uma vez, quando a linha do tempo entra na tela (sem JS ou com movimento reduzido: já desenhado)
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { tl.classList.remove('pre'); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { tl.classList.add('drawn'); setTimeout(function () { tl.classList.remove('pre'); }, 3200); io.disconnect(); } }); }, { threshold: 0.25 });
  io.observe(tl);
})();`;

// Artigos publicados: cada um tem endereço próprio, embaixo de /conteudos/.
const PUBLICADOS = [
  { path: '/conteudos/transformacao-digital-em-pequenas-empresas/', t: 'Transformação digital em pequenas empresas: comece pelas pessoas', d: 'Por que o sistema sozinho não resolve e cinco passos para começar com a equipe junto.' },
];

// ------------------------------------------------------------------ HOME
const home = {
  path: '/',
  title: 'Viviane Roque: Transformação Digital, IA e Gestão',
  description: 'Viviane Roque (Vivi Roque), especialista em transformação digital, fundadora do Aurora Premium e da Roque Business Evolution. Desde 1998 em tecnologia.',
  image: OG('home'),
  js: TL_JS,
  body: `
<section class="hero" aria-labelledby="h1">
  <div class="hero-in">
    <div class="hero-text">
      <h1 id="h1">Tecnologia de grande empresa a serviço de quem empreende</h1>
      <p class="lead">Sou Viviane Roque, a Vivi Roque, especialista em transformação digital e fundadora do Aurora Premium. Trabalho com tecnologia desde 1998 e hoje levo esse repertório ao pequeno e médio empreendedor.</p>
      <div class="btns">${cta()} <a class="btn ghost" href="/quem-sou/">Conhecer minha trajetória</a></div>
    </div>
    <div class="hero-photo"><img src="/img/viviane-roque-retrato-510w.webp" srcset="/img/viviane-roque-retrato-340w.webp 340w, /img/viviane-roque-retrato-510w.webp 510w" sizes="(min-width: 900px) 38vw, 100vw" width="510" height="564" alt="Retrato de Viviane Roque" fetchpriority="high" decoding="async"></div>
  </div>
</section>

<section class="sec dark tl-sec" id="trajetoria" aria-labelledby="tl-h">
  <div class="wrap">
    <h2 id="tl-h">De 1998 até hoje: da telefonia analógica à agência de IA</h2>
    <p class="tl-intro">Minha trajetória em sete marcos, de 1998 até hoje. Escolha um para ler mais.</p>
    <!-- REVISAR: aguardando a Viviane confirmar os anos dos marcos intermediários (Ernst & Young, NEC, manufatura e Roque). Só 1998 e 2025 são certos. -->
    ${timeline}
  </div>
</section>

<section class="sec paper" id="o-que-construo" aria-labelledby="build-h">
  <div class="wrap">
    <h2 id="build-h">O que eu construo hoje: agência de IA, Aurora Premium e EngageBot</h2>
    <p class="read">Três frentes que nasceram da mesma ideia: tecnologia que funciona no dia a dia de quem empreende.</p>
    ${BUILD}
  </div>
</section>

<section class="sec studio" id="no-que-acredito" aria-labelledby="bel-h">
  <div class="wrap">
    <h2 id="bel-h">No que Viviane Roque acredita sobre gestão e tecnologia</h2>
    <!-- REVISAR: frases vindas do site antigo e do posicionamento atual; a Viviane confirma ou troca. -->
    <ul class="beliefs">
      <li>Tecnologia de grande empresa também é para quem empreende.</li>
      <li>Estratégia sem execução é ilusão. Execução sem estratégia é exaustão.</li>
      <li>Transformação digital se faz com pessoas antes de se fazer com sistemas.</li>
      <li>Liderança verdadeira é servir ao crescimento das pessoas e da organização.</li>
    </ul>
  </div>
</section>

<section class="sec paper" id="artigos" aria-labelledby="art-h">
  <div class="wrap">
    <h2 id="art-h">Artigos de Viviane Roque</h2>
    <ul class="list-art">
${PUBLICADOS.slice(0, 3).map((a) => `      <li><h3><a href="${a.path}">${esc(a.t)}</a></h3><p>${esc(a.d)}</p></li>`).join('\n')}
    </ul>
    <p><a href="/conteudos/">Ver todos os conteúdos</a></p>
  </div>
</section>

<section class="sec dark" id="conversar" aria-labelledby="cta-h">
  <div class="wrap">
    <h2 id="cta-h">Fale com Viviane Roque</h2>
    <p class="read">Se você empreende, lidera uma equipe ou quer levar tecnologia para a sua empresa, me chame no WhatsApp. É a forma mais rápida de falar comigo.</p>
    <div class="btns">${cta()}</div>
  </div>
</section>`,
  get graph() { return [website(), profile('/', 'Viviane Roque'), person()]; },
};

// ------------------------------------------------------------------ QUEM SOU
const quemFaq = faq([
  { q: 'Quem é Viviane Roque?', a: '<p>Viviane Roque, conhecida como Vivi Roque, é especialista em transformação digital, desenvolvimento de sistemas e aplicativos e inteligência artificial, fundadora da Roque Business Evolution e do Aurora Premium. Trabalha com tecnologia desde 1998.</p>' },
  { q: 'Qual é a trajetória de Viviane Roque?', a: '<p>Começou em 1998 na BCP, depois Claro, estruturando operações digitais. Passou pela Ernst &amp; Young e pela NEC, atuou no PMO da Arena Fonte Nova na Copa de 2014, fundou a Roque Business Evolution, lançou o Aurora Premium em 2025 e criou o EngageBot. Hoje conduz uma agência de IA.</p>' },
  { q: 'O que é a Roque Business Evolution?', a: '<p>É a agência de IA, criação de sites, desenvolvimento de software e transformação digital fundada por Viviane Roque. O site é <a href="https://roquebusinessevolution.com/">roquebusinessevolution.com</a>.</p>' },
  { q: 'Viviane Roque trabalha com inteligência artificial?', a: '<p>Sim. Pela Roque Business Evolution, Viviane Roque conduz uma <a href="https://roquebusinessevolution.com/agentes-de-ia-para-empresas/">agência de IA</a> que cria agentes de inteligência artificial, automações e sites com SEO, e criou o EngageBot, atendimento com IA no WhatsApp.</p>' },
  { q: 'O que é o Aurora Premium?', a: '<p>É um sistema de agendamento e gestão para salões, barbearias, clínicas, spas e pet shops, lançado por Viviane Roque em 2025. O site é <a href="https://aurorapremium.com/">aurorapremium.com</a>.</p>' },
  { q: 'Quem criou o Aurora Premium e o EngageBot?', a: '<p>Os dois produtos foram criados por Viviane Roque pela Roque Business Evolution: o <a href="https://aurorapremium.com/">Aurora Premium</a>, lançado em 2025, é um sistema de agendamento e gestão, e o <a href="https://engagebot.com.br/">EngageBot</a> é o atendimento com IA no WhatsApp e no site.</p>' },
  { q: 'Qual é a formação de Viviane Roque?', a: '<p>Viviane Roque tem MBA em Business Intelligence (Columbia), Executive MBA em Data Science &amp; AI (MIT) e Executive MBA (FIA), além das certificações PMP, SAFe Agilist, PSM e Six Sigma Master Black Belt.</p>' },
  { q: 'Viviane Roque faz mentoria?', a: '<p>Sim, para líderes e empresários. A página de <a href="/trabalhe-comigo/">mentoria</a> explica como funciona, e o primeiro passo é uma conversa de alinhamento.</p>' },
  { q: 'Como falar com Viviane Roque?', a: `<p>Pelo WhatsApp <a href="${wa(WA_DEFAULT)}" rel="noopener">+55 11 97396-7161</a>. Também está no <a href="${SITE.linkedin}" rel="noopener me">LinkedIn</a> e no <a href="${SITE.instagram}" rel="noopener me">Instagram</a>.</p>` },
], { heading: 'Perguntas frequentes sobre Viviane Roque', pagePath: '/quem-sou/' });
const quemCrumb = [{ name: 'Início', path: '/' }, { name: 'Quem sou', path: '/quem-sou/' }];
const quem = {
  path: '/quem-sou/',
  title: 'Quem é Viviane Roque, fundadora do Aurora Premium',
  description: 'Conheça Viviane Roque: trajetória em tecnologia desde 1998, fundadora da Roque Business Evolution e do Aurora Premium e formação.',
  image: OG('quem-sou'),
  body: `
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(quemCrumb)}
    <h1 id="h1">Quem é Viviane Roque</h1>
    <p class="lead">Viviane Roque, conhecida como Vivi Roque, é especialista em transformação digital, desenvolvimento de sistemas e aplicativos e inteligência artificial, fundadora da Roque Business Evolution e do Aurora Premium. Atua em tecnologia desde 1998.</p>
  </div>
</section>

<section class="sec paper" id="trajetoria" aria-labelledby="traj-h">
  <div class="wrap">
    <div class="prose">
      <h2 id="traj-h">Trajetória profissional de Viviane Roque, de 1998 até hoje</h2>
      <figure class="photo photo-r"><img src="/img/viviane-roque-escritorio-600w.webp" srcset="/img/viviane-roque-escritorio-400w.webp 400w, /img/viviane-roque-escritorio-600w.webp 600w" sizes="(min-width: 760px) 260px, 100vw" width="600" height="600" alt="Viviane Roque em seu escritório, com livros ao fundo" loading="lazy" decoding="async"></figure>
      <!-- REVISAR: texto definitivo da história virá em pacote da direção de marketing; este é o texto-base com os fatos confirmados. -->
      <p>Comecei em tecnologia em 1998, na BCP, que depois se tornou a Claro. Naquele tempo só existia telefonia analógica, e meu trabalho era estruturar operações digitais. Acompanhei a evolução das redes até o 4G.</p>
      <p>Passei pela Ernst &amp; Young, onde trabalhei na estrutura financeira de bancos e bandeiras de cartão. Depois, na NEC, colaborei na expansão de clientes, em telecomunicações e novas tecnologias. Atuei no PMO da Arena Fonte Nova, para a Copa de 2014, e como advisor na Arena Pernambuco.</p>
            <p>Fundei a <a href="https://roquebusinessevolution.com/">Roque Business Evolution</a>, e por ela passei por manufatura, pelos lançamentos de Google e Apple e pelo desenvolvimento de sistemas para municípios. Em 2025 lancei o <a href="https://aurorapremium.com/">Aurora Premium</a>, sistema de agendamento e gestão para negócios de serviço. Depois veio o <a href="https://engagebot.com.br/">EngageBot</a>, atendimento com IA no WhatsApp e no site. Hoje a Roque Business Evolution é uma <a href="https://roquebusinessevolution.com/agentes-de-ia-para-empresas/">agência de IA</a> (AgencyAI).</p>
      <h2>Por que Viviane Roque leva tecnologia ao pequeno e médio empreendedor</h2>
      <p>Grandes empresas sempre tiveram acesso à tecnologia, à inteligência e à transformação digital. Quem empreende em um salão, em uma clínica ou em uma loja merece o mesmo nível de ferramenta, no tamanho do seu dia a dia. Meu trabalho é fazer essa ponte, gerando emprego e prosperidade.</p>
      <p>Por isso escrevo e construo de um jeito simples: a tecnologia está a serviço de quem empreende, e não o contrário. Os textos ficam na página de <a href="/conteudos/">conteúdos</a>.</p>
    </div>
  </div>
</section>

<section class="sec studio" id="o-que-construo" aria-labelledby="build-h">
  <div class="wrap">
    <h2 id="build-h">O que Viviane Roque constrói hoje: agência de IA, sistema de agendamento e atendimento com IA</h2>
    ${BUILD}
  </div>
</section>

<section class="sec paper" id="formacao" aria-labelledby="form-h">
  <div class="wrap">
    <h2 id="form-h">Certificações e formação de Viviane Roque</h2>
    <!-- REVISAR: confirmar nomes exatos das certificações e dos programas. -->
    <div class="two">
      <div>
        <h3>Certificações</h3>
        <ul class="cred"><li>PMP</li><li>SAFe Agilist</li><li>PSM</li><li>Six Sigma Master Black Belt</li></ul>
      </div>
      <div>
        <h3>Formação</h3>
        <ul class="cred"><li>MBA em Business Intelligence, Columbia</li><li>Executive MBA em Data Science &amp; AI, MIT</li><li>Executive MBA, FIA</li></ul>
      </div>
    </div>
  </div>
</section>

${quemFaq.html}

<section class="sec dark" id="conversar" aria-labelledby="cta-h">
  <div class="wrap">
    <h2 id="cta-h">Converse com Viviane Roque</h2>
    <p class="read">Para falar comigo, o caminho mais rápido é o WhatsApp.</p>
    <div class="btns">${cta()}</div>
  </div>
</section>`,
  get graph() { return [profile('/quem-sou/', 'Quem é Viviane Roque'), person(), crumbLd(quemCrumb), quemFaq.ld]; },
};

// ------------------------------------------------------------------ MINHA ATUAÇÃO
const atuaCrumb = [{ name: 'Início', path: '/' }, { name: 'Atuação', path: '/minha-atuacao/' }];
const atua = {
  path: '/minha-atuacao/',
  title: 'Atuação de Viviane Roque: Empresas e Lideranças',
  description: 'Como Viviane Roque atua: transformação digital e desenvolvimento de sistemas e aplicativos para empresas e mentoria individual para líderes e empresários.',
  image: OG('minha-atuacao'),
  body: `
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(atuaCrumb)}
    <h1 id="h1">Como Viviane Roque atua com empresas e lideranças</h1>
    <p class="lead">Viviane Roque atua como consultora de transformação digital, sistemas e aplicativos. Com empresas, o trabalho acontece por meio da Roque Business Evolution; com líderes e empresários, em mentoria individual.</p>
  </div>
</section>

<section class="sec paper" id="empresas" aria-labelledby="emp-h">
  <div class="wrap">
    <div class="prose">
      <h2 id="emp-h">Atuação com empresas: consultoria pela Roque Business Evolution</h2>
      <p>A <a href="https://roquebusinessevolution.com/">Roque Business Evolution</a> é a agência de IA, criação de sites, desenvolvimento de software e transformação digital que fundei. Atuo em frentes como estas:</p>
      <!-- REVISAR: lista mantida do site antigo; a Viviane confirma o posicionamento. -->
      <ul>
        <li>Transformação digital de ponta a ponta: processos, sistemas e modelos de negócio.</li>
        <li>Governança, PMO e gestão de portfólio de projetos.</li>
        <li>Operações inteligentes e automação com IA.</li>
        <li>Marketing estratégico orientado a dados.</li>
        <li>Times especializados para projetos estratégicos e operacionais.</li>
      </ul>
      <p><a href="/para-empresas/">Veja a página para empresas</a> ou leia o artigo <a href="${PUBLICADOS[0].path}">${esc(PUBLICADOS[0].t)}</a>.</p>
    </div>
  </div>
</section>

<section class="sec studio" id="como-trabalho" aria-labelledby="como-h">
  <div class="wrap">
    <h2 id="como-h">Como a consultoria de Viviane Roque acontece</h2>
    <ol class="steps">
      <li><b>Diagnóstico.</b> Entendo a empresa, os processos, os sistemas e os principais gargalos.</li>
      <li><b>Planejamento.</b> Defino objetivos, indicadores e um roteiro de implementação.</li>
      <li><b>Execução.</b> Implementação prática, com acompanhamento direto.</li>
      <li><b>Capacitação.</b> Preparo as equipes para manter as mudanças no dia a dia.</li>
    </ol>
  </div>
</section>

<section class="sec paper" id="liderancas" aria-labelledby="lid-h">
  <div class="wrap">
    <div class="prose">
      <h2 id="lid-h">Atuação com líderes e empresários: mentoria individual</h2>
      <p>Para quem lidera uma equipe ou um negócio e quer direção estratégica e execução consistente, ofereço mentoria individual. O trabalho combina diagnóstico, plano de ação e acompanhamento.</p>
      <p><a href="/trabalhe-comigo/">Conheça a mentoria</a>.</p>
    </div>
  </div>
</section>

<section class="sec dark" id="conversar" aria-labelledby="cta-h">
  <div class="wrap">
    <h2 id="cta-h">Converse com Viviane Roque sobre o seu caso</h2>
    <p class="read">Conte em poucas linhas o que você precisa. Respondo pelo WhatsApp.</p>
    <div class="btns">${cta('Falar no WhatsApp', 'Olá, Viviane! Quero conversar sobre a atuação com empresas ou lideranças.')}</div>
  </div>
</section>`,
  get graph() { return [webpage('/minha-atuacao/', 'Atuação de Viviane Roque'), crumbLd(atuaCrumb)]; },
};

// ------------------------------------------------------------------ MENTORIA
const mentCrumb = [{ name: 'Início', path: '/' }, { name: 'Mentoria', path: '/trabalhe-comigo/' }];
const ment = {
  path: '/trabalhe-comigo/',
  title: 'Mentoria com Viviane Roque para Líderes e Empresários',
  description: 'Mentoria individual com Viviane Roque para líderes e empresários que querem direção estratégica e execução consistente. Veja como funciona.',
  image: OG('trabalhe-comigo'),
  body: `
<!-- REVISAR: aguardando pacote da direção de marketing. Texto mantido do site antigo, com algumas expressões do posicionamento antigo retiradas, até a Viviane decidir o posicionamento da mentoria. -->
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(mentCrumb)}
    <figure class="photo photo-r"><img src="/img/viviane-roque-escritorio-600w.webp" srcset="/img/viviane-roque-escritorio-400w.webp 400w, /img/viviane-roque-escritorio-600w.webp 600w" sizes="(min-width: 760px) 260px, 100vw" width="600" height="600" alt="Viviane Roque em seu escritório, com livros ao fundo" loading="lazy" decoding="async"></figure>
    <h1 id="h1">Mentoria com Viviane Roque</h1>
    <p class="lead">A mentoria com Viviane Roque é um acompanhamento individual para líderes e empresários que querem direção estratégica e execução consistente. O primeiro passo é uma conversa de alinhamento.</p>
  </div>
</section>

<section class="sec paper" id="para-quem" aria-labelledby="pq-h">
  <div class="wrap">
    <div class="prose">
      <h2 id="pq-h">Para quem é a mentoria com Viviane Roque</h2>
      <p>Para quem já entendeu que o crescimento do negócio passa pela forma de decidir e de liderar, e está pronto para fazer o trabalho com constância.</p>
      <ul>
        <li>Líderes e executivos que querem clareza e direção estratégica.</li>
        <li>Profissionais em transição de carreira que buscam realinhar propósito.</li>
        <li>Empreendedores que sentem que o jeito de decidir limita o crescimento do negócio.</li>
        <li>Quem quer integrar prosperidade financeira e bem-estar.</li>
        <li>Quem busca uma liderança estável e consciente.</li>
      </ul>
    </div>
  </div>
</section>

<section class="sec studio" id="como-funciona" aria-labelledby="cf-h">
  <div class="wrap">
    <h2 id="cf-h">Como funciona</h2>
    <ol class="steps">
      <li><b>Diagnóstico.</b> Uma conversa profunda para identificar os padrões e os bloqueios que travam seu avanço.</li>
      <li><b>Plano estratégico.</b> Objetivos claros, metas tangíveis e um plano de ação estruturado.</li>
      <li><b>Execução acompanhada.</b> Sessões regulares, combinados entre as sessões e ajustes de rota.</li>
      <li><b>Revisão.</b> Medimos o que mudou e definimos os próximos passos.</li>
    </ol>
  </div>
</section>

<section class="sec paper" id="o-que-muda" aria-labelledby="muda-h">
  <div class="wrap">
    <h2 id="muda-h">O que muda ao longo da mentoria</h2>
    <ul class="facts read">
      <li><b>Clareza.</b> Menos ruído e mais confiança para decidir.</li>
      <li><b>Direção.</b> Você sabe aonde quer chegar e como.</li>
      <li><b>Crescimento sustentável.</b> Evolução consistente, sem esgotamento.</li>
      <li><b>Liderança autêntica.</b> Presença, propósito e impacto.</li>
    </ul>
  </div>
</section>

<section class="sec studio" id="criterio" aria-labelledby="crit-h">
  <div class="wrap">
    <div class="prose">
      <h2 id="crit-h">Critério de entrada na mentoria</h2>
      <p>Este não é um processo para todos. Trabalho com quem está pronto para a transformação. Se você se identifica com os pontos abaixo, podemos ter um bom encaixe:</p>
      <ul>
        <li>Compromisso real com a própria transformação.</li>
        <li>Disponibilidade para as sessões e para o trabalho entre elas.</li>
        <li>Disposição para questionar hábitos e sair da zona de conforto.</li>
        <li>Busca por evolução real, e não por soluções rápidas.</li>
        <li>Um momento de vida que permita dedicação ao processo.</li>
      </ul>
    </div>
  </div>
</section>

<section class="sec dark" id="proximo-passo" aria-labelledby="pp-h">
  <div class="wrap">
    <h2 id="pp-h">Mentoria: o próximo passo é uma conversa de alinhamento</h2>
    <p class="read">Essa conversa serve para entender se há encaixe entre o que você busca e o que eu ofereço.</p>
    <div class="btns">${cta('Solicitar conversa de alinhamento', 'Olá, Viviane! Quero solicitar uma conversa de alinhamento sobre a mentoria.')}</div>
  </div>
</section>`,
  get graph() { return [webpage('/trabalhe-comigo/', 'Mentoria com Viviane Roque', { '@type': ['WebPage'] }), crumbLd(mentCrumb)]; },
};

// ------------------------------------------------------------------ PARA EMPRESAS
const empCrumb = [{ name: 'Início', path: '/' }, { name: 'Para empresas', path: '/para-empresas/' }];
const emp = {
  path: '/para-empresas/',
  title: 'Viviane Roque para Empresas: Roque Business Evolution',
  description: 'Para empresas, Viviane Roque atua pela Roque Business Evolution: agência de IA, criação de sites, software e transformação digital.',
  image: OG('para-empresas'),
  body: `
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(empCrumb)}
    <h1 id="h1">Para empresas: Roque Business Evolution</h1>
    <p class="lead">Para empresas, Viviane Roque atua por meio da Roque Business Evolution, agência de IA, transformação digital e software que ela fundou.</p>
    <div class="btns"><a class="btn" href="https://roquebusinessevolution.com/">Conhecer a Roque Business Evolution</a></div>
  </div>
</section>

<section class="sec paper" id="o-que-faz" aria-labelledby="faz-h">
  <div class="wrap">
    <h2 id="faz-h">O que a Roque Business Evolution, de Viviane Roque, faz pelas empresas</h2>
    <p class="read">A Roque Business Evolution reúne estratégia, tecnologia e inteligência artificial para empresas que querem evoluir. As principais frentes:</p>
    <ul class="facts read">
      <li><b><a href="https://roquebusinessevolution.com/agentes-de-ia-para-empresas/">Agentes de IA para empresas</a>.</b> Agentes de inteligência artificial e automação de processos.</li>
      <li><b><a href="https://roquebusinessevolution.com/criacao-de-sites-profissionais/">Criação de sites profissionais</a>.</b> Sites profissionais que aparecem no Google e trazem clientes.</li>
      <li><b><a href="https://roquebusinessevolution.com/agencia-de-seo-geo-e-aeo/">Agência de SEO, GEO e AEO</a>.</b> Visibilidade no Google e nas buscas com inteligência artificial.</li>
      <li><b><a href="https://roquebusinessevolution.com/empresa-de-desenvolvimento-de-software/">Empresa de desenvolvimento de software</a>.</b> Sistemas sob medida, do MVP à produção.</li>
      <li><b><a href="https://roquebusinessevolution.com/transformacao-digital/">Transformação digital</a>.</b> Consultoria para modernizar processos e adotar IA com segurança.</li>
    </ul>
  </div>
</section>

<section class="sec studio" id="o-que-construo" aria-labelledby="build-h">
  <div class="wrap">
    <h2 id="build-h">O que eu construo hoje: agência de IA, Aurora Premium e EngageBot</h2>
    ${BUILD}
  </div>
</section>

<section class="sec dark" id="conversar" aria-labelledby="cta-h">
  <div class="wrap">
    <h2 id="cta-h">Converse com Viviane Roque sobre a sua empresa</h2>
    <p class="read">Se a sua empresa precisa de direção, governança ou transformação digital, me chame no WhatsApp.</p>
    <div class="btns">${cta('Falar no WhatsApp', 'Olá, Viviane! Quero conversar sobre a minha empresa.')}</div>
  </div>
</section>`,
  get graph() { return [webpage('/para-empresas/', 'Viviane Roque para empresas'), crumbLd(empCrumb)]; },
};

// ------------------------------------------------------------------ CONTEÚDOS
const contCrumb = [{ name: 'Início', path: '/' }, { name: 'Conteúdos', path: '/conteudos/' }];
const ARTIGOS = [
  ['O que CEOs subestimam ao assumir uma operação local no Brasil', 'As armadilhas culturais e operacionais que derrubam líderes globais ao assumir operações locais.'],
  ['Por que crescimento sem governança destrói margens', 'Crescer rápido é o sonho de qualquer negócio. Sem governança, vira ineficiência e perda de margem.'],
  ['Os 3 erros silenciosos que travam operações B2B no Brasil', 'Os maiores obstáculos ao crescimento raramente aparecem em dashboards. Eles se escondem em processos e detalhes.'],
  ['O líder que você precisa se tornar', 'Liderança não é controlar pessoas. É criar um ambiente em que elas possam crescer.'],
  ['Estratégia sem execução é ilusão', 'Por que a maioria das estratégias falha na implementação e como evitar esse erro.'],
  ['Governança que funciona na prática', 'Frameworks de governança aplicados em empresas reais.'],
];
const cont = {
  path: '/conteudos/',
  title: 'Artigos de Viviane Roque sobre Gestão e Tecnologia',
  description: 'Artigos de Viviane Roque sobre liderança, estratégia, governança e transformação digital, escritos para empresas e empreendedores.',
  image: OG('conteudos'),
  body: `
<!-- Os temas dos próximos artigos vieram do site antigo, onde os artigos nunca tiveram página própria. Artigo pronto sai de ARTIGOS e entra em PUBLICADOS, com URL individual. -->
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(contCrumb)}
    <h1 id="h1">Conteúdos de Viviane Roque</h1>
    <p class="lead">Reflexões sobre liderança, estratégia, governança e transformação digital para empresas e empreendedores. O primeiro artigo já está no ar, e os próximos temas estão logo abaixo.</p>
  </div>
</section>

<section class="sec paper" id="artigos" aria-labelledby="artigos-h">
  <div class="wrap">
    <h2 id="artigos-h">Artigos publicados</h2>
    <ul class="list-art">
${PUBLICADOS.map((a) => `      <li><h3><a href="${a.path}">${esc(a.t)}</a></h3><p>${esc(a.d)}</p></li>`).join('\n')}
    </ul>
  </div>
</section>

<section class="sec studio" id="temas" aria-labelledby="temas-h">
  <div class="wrap">
    <h2 id="temas-h">Temas dos próximos artigos de Viviane Roque</h2>
    <ul class="list-art">
${ARTIGOS.map(([t, d]) => `      <li><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('\n')}
    </ul>
  </div>
</section>

<section class="sec dark" id="conversar" aria-labelledby="cta-h">
  <div class="wrap">
    <h2 id="cta-h">Quer ser avisado dos novos artigos de Viviane Roque?</h2>
    <p class="read">Me chame no WhatsApp e eu aviso quando cada artigo for publicado.</p>
    <div class="btns">${cta('Falar no WhatsApp', 'Olá, Viviane! Quero ser avisado quando os artigos forem publicados.')}</div>
  </div>
</section>`,
  get graph() { return [webpage('/conteudos/', 'Conteúdos de Viviane Roque', { '@type': 'CollectionPage' }), crumbLd(contCrumb)]; },
};

// ------------------------------------------------------------------ ARTIGO: transformação digital em pequenas empresas
// Texto aprovado pela Viviane em 25/12/2026. Visão pessoal; a página de consultoria é a /transformacao-digital/ da Roque.
const TD = { path: PUBLICADOS[0].path, date: '2026-12-25', dateTime: '2026-12-25T10:52:00-03:00', dateText: '25 de dezembro de 2026', h1: PUBLICADOS[0].t };
const tdCrumb = [...contCrumb, { name: 'Transformação digital em pequenas empresas', path: TD.path }];
const tdFaq = faq([
  { q: 'O que é transformação digital em uma pequena empresa?', a: '<p>É mudar o jeito de trabalhar com apoio da tecnologia, para atender melhor, perder menos tempo e decidir com informação. Comprar um sistema é só uma parte disso.</p>' },
  { q: 'Quanto custa começar?', a: '<p>Depende do problema escolhido. Conversar com a equipe e desenhar o processo não exige sistema novo, e isso evita pagar por uma ferramenta que ninguém vai usar.</p>' },
  { q: 'E se a equipe resistir?', a: '<p>Ouça antes de insistir. A resistência costuma mostrar um medo ou um problema real do processo. Traga quem resiste para o teste e ajuste com essa pessoa.</p>' },
  { q: 'Preciso contratar uma consultoria?', a: '<p>Nem sempre. Os cinco passos podem ser feitos por conta própria. A ajuda de fora vale quando a empresa já tentou e parou, ou quando a mudança envolve vários sistemas.</p>' },
], { pagePath: TD.path });
const artTd = {
  path: TD.path,
  title: 'Transformação Digital em Pequenas Empresas | Viviane Roque',
  description: 'Transformação digital em pequenas empresas começa pelas pessoas. Veja cinco passos para começar, os erros comuns e onde a inteligência artificial entra.',
  image: OG('transformacao-digital-em-pequenas-empresas'),
  ogType: 'article',
  body: `
<article>
<section class="page-hero art-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(tdCrumb)}
    <h1 id="h1">${esc(TD.h1)}</h1>
    <p class="lead">Transformação digital em pequenas empresas é usar tecnologia para trabalhar melhor, atender melhor e decidir com mais clareza. Ela começa pelas pessoas que fazem o trabalho todos os dias, e só depois passa pela escolha do sistema.</p>
    <p class="cap">Por <a href="/quem-sou/">Viviane Roque</a>, <time datetime="${TD.date}">${TD.dateText}</time></p>
  </div>
</section>

<section class="sec paper"><div class="wrap"><div class="prose">
<p>Trabalho com tecnologia desde 1998. Comecei na telefonia analógica, passei por grandes operações e hoje levo esse repertório a quem empreende. Em todo esse tempo, uma ideia só ficou mais forte para mim: transformação digital se faz com pessoas antes de se fazer com sistemas.</p>
<h2>O que os números mostram</h2>
<p>Os pequenos negócios brasileiros estão mais digitais. Na <a href="https://agenciasebrae.com.br/dados/maturidade-digital-dos-pequenos-negocios-brasileiros-cresce-10-em-dois-anos/" rel="noopener">pesquisa do Sebrae</a>, a nota média de maturidade digital subiu de 35 pontos em 2024 para 39 em 2026, numa escala de 0 a 80.</p>
<p>Um dado me chama mais atenção. A <a href="https://sebraepr.com.br/impulsiona/pesquisa-maturidade-digital-dos-pequenos-negocios-2026/" rel="noopener">participação dos funcionários</a> passou de 0,9 para 2,4 pontos no mesmo período e virou o segundo item mais bem avaliado da pesquisa. Para mim, é um sinal de que as pessoas estão entrando na conversa.</p>
<h2>Por que o sistema sozinho não resolve</h2>
<p>Um sistema novo muda a rotina de alguém. Se essa pessoa não entende o motivo, ela volta para o caderno, para a planilha ou para a memória, e a empresa passa a ter dois jeitos de fazer a mesma coisa.</p>
<ul>
<li><b>Ninguém perguntou a quem usa.</b> A recepção conhece problemas que o dono não vê.</li>
<li><b>Mudou tudo de uma vez.</b> A equipe precisa aprender e atender ao mesmo tempo.</li>
<li><b>Faltou um responsável.</b> Quando a dúvida é de todos, ninguém responde.</li>
<li><b>Digitalizaram a bagunça.</b> Um processo confuso continua confuso dentro do computador.</li>
</ul>
</div></div></section>

<section class="sec studio" id="cinco-passos" aria-labelledby="passos-h"><div class="wrap">
<h2 id="passos-h">Como começar em cinco passos</h2>
<ol class="steps">
<li><b>Escolha um problema, e não uma ferramenta.</b> Prefira algo que se repete toda semana, como faltas na agenda, pedidos perdidos ou caixa que não fecha.</li>
<li><b>Converse com quem faz o trabalho.</b> Pergunte onde a pessoa perde tempo e o que ela já tentou.</li>
<li><b>Desenhe o jeito novo no papel.</b> Escreva quem faz o quê, em que ordem e o que deixa de ser feito.</li>
<li><b>Teste pequeno.</b> Comece com uma pessoa, um setor ou uma semana, e ajuste antes de levar para todos.</li>
<li><b>Meça e conte o resultado.</b> Escolha um número simples, compare antes e depois e mostre para a equipe.</li>
</ol>
</div></section>

<section class="sec paper"><div class="wrap"><div class="prose">
<h2>Um exemplo do dia a dia</h2>
<p>Imagine um salão que quer reduzir faltas. O caminho mais comum é contratar um sistema e avisar a equipe na segunda-feira.</p>
<p>O caminho que recomendo é outro. A dona pergunta à recepção por que as clientes faltam, combina quem cuida das confirmações e testa o lembrete por algumas semanas. Só então compara as faltas de antes e de depois.</p>
<p>Foi pensando nesse dia a dia que criei o <a href="https://aurorapremium.com/">Aurora Premium</a>, sistema de agendamento e gestão para quem atende com hora marcada.</p>
<h2>E a inteligência artificial?</h2>
<p>A regra é a mesma. A inteligência artificial ajuda a responder clientes, organizar informações e tirar tarefas repetidas das mãos da equipe. As pessoas continuam decidindo o que ela pode fazer sozinha e o que precisa de aprovação.</p>
<p>Comece por uma tarefa simples e de baixo risco. Quando a equipe confiar no resultado, passe para a próxima.</p>
</div></div></section>
</article>

${tdFaq.html}

<section class="sec dark" id="conversar" aria-labelledby="cta-h">
  <div class="wrap">
    <h2 id="cta-h">Vamos conversar sobre a sua empresa</h2>
    <p class="read">Pela <a href="https://roquebusinessevolution.com/transformacao-digital/">Roque Business Evolution</a>, faço esse trabalho do diagnóstico à capacitação da equipe. Se quiser contar onde a sua operação trava hoje, me chame no WhatsApp.</p>
    <div class="btns">${cta('Falar no WhatsApp', 'Olá, Viviane! Li o seu artigo sobre transformação digital e quero conversar sobre a minha empresa.')}</div>
  </div>
</section>`,
  get graph() {
    return [
      webpage(TD.path, TD.h1),
      {
        '@type': 'Article', '@id': pageUrl(TD.path) + '#article', headline: TD.h1, description: artTd.description,
        image: SITE.url + artTd.image, datePublished: TD.dateTime, dateModified: TD.dateTime, inLanguage: 'pt-BR',
        author: PERSON_REF,
        publisher: PERSON_REF, mainEntityOfPage: { '@id': pageUrl(TD.path) + '#page' },
      },
      tdFaq.ld, crumbLd(tdCrumb),
    ];
  },
};

// ------------------------------------------------------------------ CONTATO
const contatoCrumb = [{ name: 'Início', path: '/' }, { name: 'Contato', path: '/contato/' }];
const contato = {
  path: '/contato/',
  title: 'Contato | Viviane Roque',
  description: 'Fale com Viviane Roque pelo WhatsApp +55 11 97396-7161. Também no LinkedIn e no Instagram.',
  image: OG('contato'),
  body: `
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(contatoCrumb)}
    <h1 id="h1">Fale com Viviane Roque</h1>
    <p class="lead">A forma mais rápida de falar com Viviane Roque é pelo WhatsApp, no número +55 11 97396-7161.</p>
    <div class="btns">${cta()}</div>
  </div>
</section>

<section class="sec paper" id="canais" aria-labelledby="canais-h">
  <div class="wrap">
    <h2 id="canais-h">Outros canais para falar com Viviane Roque</h2>
    <!-- REVISAR: nenhum e-mail publicado até a Viviane confirmar qual usar. -->
    <ul class="facts read">
      <li><b>LinkedIn.</b> <a href="${SITE.linkedin}" rel="noopener me">linkedin.com/in/vivianepereirambas</a></li>
      <li><b>Instagram.</b> <a href="${SITE.instagram}" rel="noopener me">@viviroqueoficial</a></li>
      <li><b>Para empresas.</b> <a href="https://roquebusinessevolution.com/contato/">Roque Business Evolution</a></li>
      <li><b>Sistema de agendamento e gestão.</b> <a href="https://aurorapremium.com/">Aurora Premium</a></li>
    </ul>
  </div>
</section>`,
  get graph() { return [webpage('/contato/', 'Contato de Viviane Roque', { '@type': 'ContactPage' }), crumbLd(contatoCrumb)]; },
};

// ------------------------------------------------------------------ LEGAL
const privCrumb = [{ name: 'Início', path: '/' }, { name: 'Política de Privacidade', path: '/politica-de-privacidade/' }];
const priv = {
  path: '/politica-de-privacidade/',
  title: 'Política de Privacidade | Viviane Roque',
  description: 'Política de privacidade do site viviroque.com.br: quais dados pessoais são tratados, para quê, por quanto tempo e como exercer seus direitos (LGPD).',
  image: OG('home'),
  body: `
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(privCrumb)}
    <h1 id="h1">Política de Privacidade</h1>
    <p class="lead">Esta política explica como o site viviroque.com.br trata dados pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018). Última atualização: 21 de outubro de 2026.</p>
  </div>
</section>
<section class="sec paper"><div class="wrap"><div class="prose">
<!-- REVISAR: texto jurídico escrito a partir do que o site faz hoje; recomenda-se revisão jurídica antes da virada. -->
<h2>1. Quem é a responsável</h2>
<p>A responsável pelo tratamento de dados neste site é Viviane Roque. Para qualquer assunto sobre dados pessoais, fale pelo WhatsApp +55 11 97396-7161.</p>
<h2>2. Quais dados o site trata</h2>
<p>O site é informativo e não tem formulários, cadastro nem área de login. Os dados tratados são:</p>
<ul>
<li><b>Dados técnicos de acesso</b> (endereço IP, navegador, data e hora), registrados pelo provedor de hospedagem do site, o GitHub Pages, para manter o site no ar e seguro.</li>
<li><b>Dados que você envia ao chamar pelo WhatsApp</b> (nome, número de telefone e conteúdo da mensagem). Esses dados são tratados pelo WhatsApp e por Viviane Roque para responder à sua conversa.</li>
</ul>
<p>O site não usa cookies de publicidade nem de rastreamento de comportamento.</p>
<h2>3. Para que usamos e em que base legal</h2>
<ul>
<li>Responder à sua mensagem e conversar sobre mentoria ou serviços: execução de procedimentos preliminares relacionados a um possível contrato, a pedido do titular (LGPD, art. 7º, V), e legítimo interesse (art. 7º, IX).</li>
<li>Manter a segurança e o funcionamento do site: legítimo interesse (art. 7º, IX).</li>
</ul>
<h2>4. Com quem os dados são compartilhados</h2>
<p>Os dados não são vendidos. Podem ser tratados por prestadores necessários ao serviço: o provedor de hospedagem (GitHub Pages) e o WhatsApp (Meta). Esses prestadores têm as próprias políticas de privacidade.</p>
<h2>5. Por quanto tempo</h2>
<p>As conversas de WhatsApp são mantidas pelo tempo necessário para o atendimento e para cumprir obrigações legais. Os registros técnicos seguem a política do provedor de hospedagem.</p>
<h2>6. Seus direitos</h2>
<p>Você pode pedir confirmação de que tratamos seus dados, acesso, correção, anonimização, portabilidade, eliminação e informação sobre compartilhamento, e pode revogar consentimentos (LGPD, art. 18). Para exercer qualquer direito, fale pelo WhatsApp +55 11 97396-7161.</p>
<h2>7. Segurança</h2>
<p>O site é servido por conexão segura (HTTPS). Adotamos medidas razoáveis para proteger os dados, mas nenhum sistema é totalmente imune a falhas.</p>
<h2>8. Links para outros sites</h2>
<p>O site tem links para o Aurora Premium, a Roque Business Evolution, o LinkedIn e o Instagram. Cada um deles tem a própria política de privacidade.</p>
<h2>9. Mudanças nesta política</h2>
<p>Esta política pode ser atualizada. A data da última atualização fica no topo da página.</p>
</div></div></section>`,
  get graph() { return [webpage('/politica-de-privacidade/', 'Política de Privacidade'), crumbLd(privCrumb)]; },
};

const termCrumb = [{ name: 'Início', path: '/' }, { name: 'Termos de Uso', path: '/termos-de-uso/' }];
const term = {
  path: '/termos-de-uso/',
  title: 'Termos de Uso | Viviane Roque',
  description: 'Termos de uso do site viviroque.com.br: finalidade informativa, propriedade intelectual, limites de responsabilidade e contato.',
  image: OG('home'),
  body: `
<section class="page-hero" aria-labelledby="h1">
  <div class="wrap">
    ${crumbHtml(termCrumb)}
    <h1 id="h1">Termos de Uso</h1>
    <p class="lead">Estes termos explicam as regras de uso do site viviroque.com.br. Ao navegar por ele, você concorda com o que está escrito aqui. Última atualização: 21 de outubro de 2026.</p>
  </div>
</section>
<section class="sec paper"><div class="wrap"><div class="prose">
<!-- REVISAR: texto jurídico escrito a partir do que o site faz hoje; recomenda-se revisão jurídica antes da virada. -->
<h2>1. Sobre o site</h2>
<p>O site viviroque.com.br apresenta a trajetória, a atuação e os conteúdos de Viviane Roque. O conteúdo é informativo e não substitui consultoria, mentoria ou aconselhamento profissional contratado.</p>
<h2>2. Uso adequado</h2>
<p>Você pode navegar e compartilhar os links do site. Não é permitido tentar comprometer a segurança do site, copiar o conteúdo para fins comerciais sem autorização ou se passar por Viviane Roque.</p>
<h2>3. Propriedade intelectual</h2>
<p>Textos, imagens, marcas e demais materiais do site pertencem a Viviane Roque e à Roque Business Evolution Serviços Ltda. Para reproduzir qualquer parte, peça autorização.</p>
<h2>4. Limites de responsabilidade</h2>
<p>Buscamos manter as informações corretas e atualizadas, mas o site é oferecido no estado em que está. Resultados de mentoria ou de serviços dependem de cada caso e não são garantidos pelo conteúdo do site.</p>
<h2>5. Links para outros sites</h2>
<p>Os links para sites de terceiros e para outras empresas de Viviane Roque levam a ambientes com regras próprias, pelos quais este site não responde.</p>
<h2>6. Contato</h2>
<p>Dúvidas sobre estes termos: WhatsApp +55 11 97396-7161.</p>
<h2>7. Lei aplicável</h2>
<p>Estes termos seguem a legislação brasileira.</p>
</div></div></section>`,
  get graph() { return [webpage('/termos-de-uso/', 'Termos de Uso'), crumbLd(termCrumb)]; },
};

for (const p of [home, quem, atua, ment, emp, cont, artTd, contato, priv, term]) writePage(p);
finish();
