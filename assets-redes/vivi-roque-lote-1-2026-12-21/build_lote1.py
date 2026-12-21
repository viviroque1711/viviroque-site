from PIL import Image, ImageDraw, ImageFont
import os, textwrap, subprocess
BASE=os.path.expanduser('~/workspace/conteudo/vivi-sistema-21-12/lote-1')
BG=(12,12,14); GOLD=(201,141,58); WHITE=(245,242,238); GRAY=(180,178,175); CARD=(28,28,32)
FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FR='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FS='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def font(p,s): return ImageFont.truetype(p,s)
def wrap(d,t,f,w):
    words=t.split(); lines=[]; cur=''
    for x in words:
        if d.textlength(cur+' '+x,font=f)<=w: cur=(cur+' '+x).strip()
        else: lines.append(cur); cur=x
    if cur: lines.append(cur)
    return lines
def slide(path,W,H,kicker,title,body='',footer='Vivi Roque · sites, Google e IAs',dark=True,big=92):
    im=Image.new('RGB',(W,H),BG if dark else (238,235,231)); d=ImageDraw.Draw(im)
    tc=WHITE if dark else (20,20,22); bc=GRAY if dark else (80,80,85)
    x=80; y=110
    d.text((x,y),kicker.upper(),font=font(FB,34),fill=GOLD); y+=90
    f=font(FS,big)
    for ln in wrap(d,title,f,W-160):
        d.text((x,y),ln,font=f,fill=tc); y+=int(big*1.12)
    y+=40
    if body:
        bf=font(FR,46)
        for para in body.split('\n'):
            for ln in wrap(d,para,bf,W-160):
                d.text((x,y),ln,font=bf,fill=bc); y+=62
            y+=18
    # mock tela/problema no meio (não arte vazia)
    py=max(y+60,H//2-80)
    if py+430>H-180: py=H-610
    d.rounded_rectangle([80,py,W-80,py+430],radius=36,fill=CARD if dark else (255,255,255),outline=GOLD,width=3)
    d.rounded_rectangle([120,py+45,W-120,py+125],radius=40,outline=GRAY,width=3)
    d.text((155,py+62),'serviço + sua cidade',font=font(FR,38),fill=bc)
    for i,lab in enumerate(['Você aparece?','Concorrente aparece','Cliente escolhe']):
        yy=py+175+i*78
        d.ellipse([130,yy,162,yy+32],fill=GOLD if i==1 else GRAY)
        d.text((185,yy-4),lab,font=font(FB,40),fill=tc)
    d.line([(80,H-150),(W-80,H-150)],fill=GOLD,width=3)
    d.text((80,H-115),footer,font=font(FB,32),fill=tc)
    im.save(path,quality=92)
    return path

reels={
 'r1-google-assim':[
  ('Diagnóstico Google','Seu Google Meu Negócio está assim?',''),
  ('Sinal 1','Sem foto atual.','Quem procura não sabe se você ainda está aberto.'),
  ('Sinal 2','Avaliação antiga.','A última foi há meses? O concorrente respondeu ontem.'),
  ('Sinal 3','Horário errado.','Um horário errado já manda o cliente para outro.'),
  ('A conta','Isso não é detalhe.','É cliente procurando agora e escolhendo quem parece vivo.'),
  ('Responde aqui','Quantos desses o seu tem?','0, 1, 2 ou 3? Comenta o número.')],
 'r2-site-ia-invisivel':[
  ('Site com IA','“Fiz meu site com IA e não apareço no Google.”',''),
  ('O problema','Bonito não é encontrável.','Foto bonita não explica serviço, cidade e para quem é.'),
  ('O que falta','Página que responde.','“Quanto custa? Onde fica? Como chama?” escrito em texto.'),
  ('O que falta','Google ligado ao site.','Perfil da empresa, avaliações e dados iguais em tudo.'),
  ('A regra','Ferramenta acelera.','Estratégia é o que faz ser encontrado.'),
  ('Responde aqui','Seu site foi feito com IA ou com alguém?','Comenta: IA ou PESSOA.')],
 'r3-nome-diferente':[
  ('GEO na prática','Seu nome está diferente em cada lugar?','Site diz um. Google diz outro. Instagram, outro.'),
  ('O efeito','A IA se confunde.','Se ela não tem certeza que é a mesma empresa, ela indica outra.'),
  ('Confere 3 coisas','Nome. Endereço. Telefone.','Iguais no site, no Google e nos perfis.'),
  ('Também','Serviço + cidade escritos.','Não só na foto. Em texto que Google e IA leem.'),
  ('Responde aqui','Confere aí agora.','Igual ou diferente? Me conta nos comentários.')],
}
for name,frames in reels.items():
    os.makedirs(f'{BASE}/reels/{name}',exist_ok=True)
    for i,(k,t,b) in enumerate(frames,1):
        slide(f'{BASE}/reels/{name}/frame-{i:02d}.jpg',1080,1920,k,t,b,big=96)
    slide(f'{BASE}/reels/{name}-capa.jpg',1080,1920,frames[0][0],frames[0][1],frames[0][2],big=96)
    # video concat
    lst=f'{BASE}/reels/{name}/list.txt'
    with open(lst,'w') as fh:
        for i in range(1,len(frames)+1):
            fh.write(f"file 'frame-{i:02d}.jpg'\nduration 3.2\n")
        fh.write(f"file 'frame-{len(frames):02d}.jpg'\n")
    subprocess.run(['ffmpeg','-y','-f','concat','-safe','0','-i',lst,'-vf','fps=30,format=yuv420p','-c:v','libx264','-r','30',f'{BASE}/reels/{name}.mp4'],check=True,capture_output=True)

car=[
 ('Aparecer no Google','5 passos pra aparecer no Google de graça.','O 3º quase ninguém faz.'),
 ('Passo 1','Perfil da empresa completo.','Nome, categoria certa, horário e telefone atualizados.'),
 ('Passo 2','Foto real e atual.','Fachada, equipe e serviço. Não só logo.'),
 ('Passo 3','Peça avaliação toda semana.','E responda todas. Avaliação recente é prova viva.'),
 ('Passo 4','Serviço + cidade no site.','Uma página para cada serviço, escrita como o cliente procura.'),
 ('Passo 5','Dados iguais em tudo.','Site, Google e Instagram dizendo a mesma coisa.'),
 ('Salva','Salva pra fazer no fim de semana.','Qual passo falta no seu negócio? Comenta o número.')]
os.makedirs(f'{BASE}/carrossel/5-passos-google',exist_ok=True)
for i,(k,t,b) in enumerate(car,1):
    slide(f'{BASE}/carrossel/5-passos-google/{i:02d}.jpg',1080,1350,k,t,b,dark=(i in (1,7)),big=78)

slide(f'{BASE}/post/avaliacoes-concorrente.jpg',1080,1350,'Espione certo','Leia as avaliações negativas do concorrente.','É lá que está o seu próximo cliente.\n\nReclamação repetida = serviço que ninguém entrega bem.\nTransforme isso em página, oferta e resposta no seu Google.\n\nQual reclamação você mais vê no seu ramo?',dark=False,big=76)

stories={
 's1-google':[('Pergunta rápida','Você aparece quando buscam seu serviço + cidade?','Enquete: SIM / NUNCA TESTEI'),('Faz o teste','Busca como cliente, não pelo seu nome.','Serviço + bairro/cidade. Você está entre os primeiros?'),('Me conta','Apareceu você ou o concorrente?','Responde aqui que eu te digo o próximo passo.')],
 's2-site-ia':[('Pergunta rápida','Seu site aparece no Google?','Enquete: SIM / NÃO SEI'),('O erro','Site bonito sem texto claro é invisível.','Serviço, cidade e preço/faixa precisam estar escritos.'),('Caixinha','Qual sua maior dúvida sobre site e Google?','Pergunta aqui.')],
 's3-ia-indica':[('Teste de hoje','Pergunta pra IA quem faz seu serviço na sua cidade.','Ela indicou você?'),('Se não indicou','Não é azar.','Falta resposta clara no site + avaliações + dados consistentes.'),('Me conta','Indicou você ou o concorrente?','Responde com seu ramo + cidade.')]}
for name,frames in stories.items():
    os.makedirs(f'{BASE}/stories/{name}',exist_ok=True)
    for i,(k,t,b) in enumerate(frames,1):
        slide(f'{BASE}/stories/{name}/{i:02d}.jpg',1080,1920,k,t,b,big=88)
print('ok')
