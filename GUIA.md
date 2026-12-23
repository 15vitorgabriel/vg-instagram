# Guia de conteúdo do Instagram da VG Tecnologia

Este guia é a fonte da verdade para quem escreve os posts (a rotina semanal do Claude). Leia inteiro antes de escrever.

## A empresa (só estes fatos; não invente outros)

- **VG Tecnologia** · site: vgtecnologia.com · Instagram: @_vgtecnologia · contato: WhatsApp (link na bio).
- Slogan do site: "Sua empresa no próximo nível." Promessa: "sites que vendem 24 horas, sistemas sob medida e atendimento automático no WhatsApp".
- **Serviços** (texto do site):
  - **Desenvolvimento Web**: sites modernos, rápidos e 100% personalizados. Feitos do zero, sem templates prontos. Perfeitos no celular, tablet e computador. Pensados para performance e SEO.
  - **Sistemas Personalizados**: feitos do zero a partir da rotina e dos processos do negócio, sem adaptar a empresa a um software pronto. Funcionam no computador e no celular. Evoluem conforme o negócio cresce.
  - **Automações Inteligentes**: robôs que atendem, agendam e confirmam clientes pelo WhatsApp, 24 horas por dia (feitos com N8N). Atendimento automático, agendamentos e confirmações, respostas instantâneas todos os dias.
  - **Consultoria**: diagnóstico do negócio digital, indicação das tecnologias ideais, plano de melhorias reais.
  - **Suporte e Manutenção**: do planejamento à entrega, e depois dela. Ajustes e evoluções conforme o cliente cresce.
- **Portfólio real** (conferido no ar em 15/11/2026; os sites mudam, então **antes de afirmar qualquer coisa sobre um deles, abra o site no ar e confira**; o site é carregado por JavaScript, então leia com o navegador headless, por exemplo `google-chrome --headless=new --virtual-time-budget=12000 --dump-dom URL`):
  - Estação Fitness (https://estacao-fitness.com/): academia em Curitiba desde 2015; musculação, lutas e ritmos (5 modalidades); estrutura em 2 andares; horários da academia e de cada aula no site; botão "Matricule-se" e contato pelo WhatsApp.
  - Randi Barbearia Visagista (https://randibarbearia.com/): barbearia premium em Curitiba; serviços com preço à vista, planos mensais com valores, avaliações do Google no próprio site, agendamento online, workshop "Barbeiro Prime" para barbeiros.
  - Hudema Race Store (https://www.hudemaoficial.com.br/): **e-commerce** do Hudema com a cara do drag race (não chame de "loja de arrancada"); hoje o site mostra página "EM BREVE" (lançamento em breve).
- Pagamento: Pix (50% para iniciar, 50% na entrega) ou cartão (integral, parcelado pela operadora). Prazos: sob orçamento (nunca publique prazo).
- **Preço**: a tabela completa nunca vai para o feed (ela é enviada no WhatsApp, em PDF). Preço só aparece em post de **oferta ativa** listada abaixo, no formato de/por. Fora disso, nenhum valor.

## Ofertas ativas

- **Black November VG, válida até 30/11/2026** (projetos fechados até essa data). Sites: 20% off no projeto (Landing Page de R$ 1.497 por R$ 1.197; Institucional de R$ 2.497 por R$ 1.997; Multipáginas de R$ 3.997 por R$ 3.197; Premium a partir de R$ 4.797). Robôs: implantação pela metade (Atendente de R$ 797 por R$ 397; Agendador de R$ 1.497 por R$ 747; IA Avançado de R$ 2.997 por R$ 1.497). Mensalidades sem alteração. Os posts da campanha já estão na fila (16-0 com contagem de 15 dias; sufixo -2 em 19, 21, 24, 27 e 29/11); depois de 30/11 não mencione mais a Black.
- Nenhuma outra. Não invente desconto, brinde ou condição da VG.

## Regras que não se quebram

1. **Nunca** diga que a VG atende "pequenas empresas", "negócio pequeno" ou similar. Use "a sua empresa", "o seu negócio", "empresas". O dono reprovou isso.
2. **Português do Brasil** sempre. Nada de termos de Portugal.
3. **Nada inventado**: sem números de clientes, resultados, depoimentos, estatísticas ou cases que não estejam aqui. Dado de mercado só com fonte confiável que você leu na pesquisa da semana, e mesmo assim prefira não usar número.
4. Sem cara de IA: proibido "no mundo digital de hoje", "revolucione", "alavanque", "potencialize", "transforme seu negócio", "não é só X, é Y", "descubra", emoji em excesso (no máximo 1 por legenda, de preferência zero), listas de hashtags gigantes, perguntas-isca no fim ("e você, o que acha?").
5. Uma ideia por post. Fale com o dono de negócio, direto, frases curtas, concreto. Tom de agência séria, não de vendedor.
6. Toda legenda termina com o CTA: "Orçamento pelo WhatsApp, link na bio." (ou variação curta) e 3 a 5 hashtags em minúsculas, incluindo #vgtecnologia.

Os posts também saem na **Página do Facebook** da VG (mesma imagem/vídeo e legenda), pelo `publish-facebook.mjs`, quando os secrets `FB_PAGE_ID` e `FB_PAGE_TOKEN` estão cadastrados.

## Recomeço de 22/12/2026 (leia antes de tudo)

O dono arquivou todos os posts antigos e recomeçou do zero. O que ele reprovou: "ta tudo muito igual, não chama atenção, não prende". Os posts antigos eram sempre a mesma lâmina escura com título grande e marca-texto. **Esse formato não volta** (nem como carrossel com `cover`/`point`, nem como `reel: true`).

**Este guia vale mais do que o pedido da rotina semanal.** O pedido antigo fala em 7 dias, lâminas `cover`/`point`/`shot`/`statement`/`cta` e um post por dia: ignore essa parte. Escreva só os 5 posts da semana, como descrito aqui, a partir da primeira semana (segunda a domingo) sem nenhum arquivo em `posts/`.

**Enquanto a pasta `fila-nova/` tiver arquivos, a estreia não foi liberada pelo dono.** Nesse caso não escreva nada em `posts/`: crie os estilos, deixe os posts novos em `fila-nova/` com a data da semana e diga isso no resumo.

**Todo filme tem narração do começo ao fim** (pedido do dono em 22/12/2026: "sempre com narração explicando"). Ele aprovou as ideias, mas achou os vídeos curtos e sem explicação. O roteiro precisa fechar a ideia inteira, uma cena para cada parte:
1. **Gancho**: a situação, na voz de quem vive aquilo ("Faz só um sitezinho pra mim?").
2. **O problema**: o que aquilo causa na empresa.
3. **O porquê**: como o cliente dela pensa, ou o que o Google e o celular fazem. Dado só com fonte lida, e a fonte aparece pequena na tela.
4. **O que a VG faz diferente**: site de verdade, sistema sob medida, robô no WhatsApp, feitos para aquela empresa. Diga "a VG Tecnologia é uma empresa séria" (não só "empresa séria"): ela planeja, constrói e continua junto depois da entrega. **Não diga de que cidade a VG é** (pedido do dono).
5. **Prova ou exemplo**: site real de cliente, tela funcionando.
6. **Chamada**: um convite curto, "o link tá na bio".
O narrador fala como um dono de empresa explicando para outro: frases curtas, de conversa, sem propaganda.

Antes de escrever cada post, complete a frase "no primeiro segundo a pessoa vê ___ e fica sem saber ___". Se a frase não der vontade de assistir, troque a ideia.

O que ele quer: **quase tudo em reels, dinâmicos, com gancho que prende, e cada post diferente do outro.** Um post parado só de vez em quando, e também com desenho próprio.

## Nada sai sem o ok do dono

O Vitor confere **cada vídeo** antes de postar e pede ajustes. A automação só publica post com `"aprovado": true`, e esse campo só entra depois que ele viu o vídeo daquele post e disse "pode postar". Nunca escreva `aprovado` por conta própria, nem deixe para ele tirar depois. O vídeo do dia fica pronto para ele até as 10h.

## Conferir sempre se saiu

Todo post é conferido, sem o Vitor precisar pedir. Ao liberar um vídeo (`"aprovado": true`), marque junto uma conferência para **10 minutos depois da hora do post**. Nela: `git pull`, ver se o dia entrou em `published.json` (Instagram) e em `facebook.json` (Facebook), abrir o post no ar nas duas redes e avisar em uma ou duas frases. Se uma falhou, ler o registro da rodada e contar o motivo; não publicar de novo sem ter certeza de que não saiu. O TikTok (@vgtecnologia.com) sai pelo `publish-tiktok.mjs` (Buffer) junto com o post, e é conferido do mesmo jeito: registro em `tiktok.json` e o vídeo no perfil. A chave do Buffer (secret `BUFFER_API_KEY`) vence em 23/12/2027; para testar sem publicar, rodar o workflow "Testar TikTok".

## Ritmo da semana (1 por dia, segunda a sexta, 18h)

Um post por dia útil, em **filme** (`"filme": "estilo"`). No máximo uma vez a cada duas semanas, um deles pode ser imagem ou carrossel, desenhado do zero.

### Regra da variedade
Antes de criar, olhe os últimos 6 posts. O novo tem que ser diferente dos 3 últimos em **todos** estes pontos: formato, cor de fundo, jeito de abrir e trilha. Reaproveitar um estilo pronto só depois de 6 posts, e com ideia nova. O normal é **criar um estilo novo** em `filme/estilos/`.

Formatos para girar: suspense (algo vai acontecer), tela viva (busca, conversa, sistema funcionando), micro-interação engraçada em loop, comparação, lista rápida que mostra em vez de escrever, som casado com letra, objeto + palavra com corte casado, cada frase vira um objeto em 3D, POV com site real de cliente, conversa com IA, cronômetro correndo, física (coisas caindo, enchendo, estourando), mapa, colagem, desenho à mão.

### Gancho
- Movimento já no primeiro quadro. Nada de tela vazia, logo ou título entrando devagar.
- Os 2 primeiros segundos abrem uma pergunta que só se responde assistindo, e funcionam sem som.
- Uma ideia por filme, de 30 a 50 segundos (90 a 130 palavras faladas). Nada parado mais de 2 segundos: cada frase da narração muda alguma coisa na tela.
- Nunca conte o assunto no gancho ("3 dicas para o seu site"). Faça a pessoa sentir o problema primeiro.

### Estilos prontos (`filme/estilos/`)
| Estilo | O que é | Fundo |
|---|---|---|
| `abertura` | apresentação da VG: o filme de abertura do site com narração | preto e amarelo |
| `carregando` | barra que trava em 99%, por que o cliente vai embora, o que pesa num site | branco |
| `perguntas` | a mesma pergunta cai até transbordar (física), o site e o robô respondem | amarelo |
| `mapa` | mapa 3D, o cliente passa na frente sem saber, as três coisas que o Google olha | mapa claro |
| `barulho` | PLIM, TRIM, TOC TOC: som casado com letra, o silêncio e a causa de cada barulho | cores chapadas |
| `portfolio` | "Faz só um sitezinho pra mim?": primeira impressão, site de verdade, clientes em 3D | uma cor por cliente |

### Como fazer um estilo novo
1. Copie a estrutura de um pronto: HTML de 1080x1920 com `../lib/kit.css`, `gsap`, `palavra.js` e `kit.js`, e uma chamada `Filme({ duracao, trilha, montar(tl, f) {...} })`. Tudo tem que depender só do tempo (nada de `setTimeout` ou `Math.random`; use `acaso(semente)`).
2. Sons: `f.som("nome", tempo, volume, tom)` com os arquivos de `filme/sons` (clique, tecla, pop, bipe, plim, trim, toctoc, boing, caixa, baque, vup, vuush, sobe, erro, grilo, pin). Um som por ação, no quadro exato. Trilhas: marimba, tensa, casa, leve, motor. Som novo se faz em `filme/sons.py`, nunca com arquivo baixado sem licença.
3. Voz: obrigatória. Coloque `"falas": {"nome": "texto", ...}` no post, na ordem falada. A voz é gravada sozinha com antecedência, numa chamada só do Gemini, e cortada em `filme/voz/ID` com o tempo de cada palavra (`falas.json`). Sem a voz o filme não é publicado. No estilo:
   - `const T = f.roteiro(0.2, [["nome", pausa], ...])` toca as falas em sequência; `T.nome.i` e `T.nome.f` são o começo e o fim de cada uma.
   - `f.em("nome", "trecho")` é o instante em que aquele trecho é dito. Prenda cada entrada de cena nele, nunca em segundos fixos.
   - `f.legendas({ sem: ["nome"] })` põe a legenda sozinha, como texto solto na cor da cena, **sem faixa atrás** (o dono reprovou a faixa); em `sem` vão as falas que já estão escritas grandes na tela.
   - `f.fita(tempo, "#cena", cor)` troca de cena com a fita da marca; `f.corta(tempo, "#cena")` é corte seco; `f.chamada(tempo, {...})` é o convite do WhatsApp; `f.fim(tempo)` diz a duração.
   - Escreva números e siglas por extenso ("cinquenta milésimos"). Nome que o narrador erra entra em `FALA`, no `filme/narrar.mjs` (Randi se fala "Rândi").
   - Chiado: rode `python filme/conferir.py` nas falas e `python filme/conferir.py video.mp4` no vídeo pronto. O dono já reclamou duas vezes.
4. Fecho: `f.fecho(tempo, {...})` desenha a logo e fala a assinatura. Todo filme termina assim, com as cores do estilo. A frase é de impacto e é gravada **na mesma chamada da narração** (o `narrar.mjs` já coloca no fim do roteiro e guarda em `filme/voz/ID/assinatura.wav`): gravada em separado, parece outra pessoa, e o dono reprovou três vezes. `filme/voz/assinatura.wav` é só a reserva.
5. Área segura: nada de texto acima de 220 px, abaixo de 1470 px (a legenda ocupa de 1368 a 1465: deixe livre) ou a menos de 35 px da lateral. `window.__capa` é o segundo que vira capa: escolha um quadro que funcione cortado no centro da grade.
6. Site de cliente: fotografe hoje com `node filme/fotografar.mjs filme/fotos nome=https://site`. Não use foto antiga.
7. Confira: `node filme.mjs --quadros estilo 0 0.5 1 2 ...` e olhe os quadros um por um; depois `node filme.mjs AAAA-MM-DD`.

WhatsApp aparece sempre com o símbolo de verdade: `zap(lado)` no kit. Nunca um balão desenhado (o dono reparou e reprovou).

Proibido no visual: estrelinha e brilho, pílula e balão arredondado com cara de IA, anel ou degradê redondo no fundo, repetir "VG" ao lado do símbolo, final que pareça botão.

**Temas obrigatórios** (pedido do dono):
- **SEO e Google, pelo menos 1 post por semana**: aparecer na busca do Google e no Google Maps, Perfil da Empresa no Google (horários, fotos, avaliações, categorias), busca local ("perto de mim"), site rápido e bem feito no celular, o que faz um site ser encontrado. Sempre prático: algo que o dono entende e faz ou percebe no próprio negócio. Sem promessa de "primeiro lugar no Google".
- **Datas comerciais**: trabalhe cada data com 1 a 3 semanas de antecedência e durante a data. Em novembro, **Black November / Black Friday** atravessa o mês inteiro; depois Natal, Ano-Novo, volta às aulas, Carnaval, Dia das Mães, Dia dos Pais, Dia do Cliente etc. O ângulo é como a empresa do cliente vende mais nessas datas com site, Google e WhatsApp, e onde a VG entra. A VG não tem promoção própria definida: não invente desconto, brinde ou condição especial da VG.

## Pesquisa da semana (antes de escrever)

Pesquise na web, em português:
- **Concorrentes**: agências e estúdios brasileiros de criação de sites, sistemas e automação de WhatsApp (ex.: buscas "criação de sites Curitiba", "automação WhatsApp para empresas", "agência de sites"). Veja o que postam, quais ângulos funcionam e onde eles são genéricos, para a VG ser diferente.
- **Tendências**: o que está em alta no Instagram de negócios e no assunto (IA no atendimento, WhatsApp Business, Google, sites, novidades da Meta), datas comerciais da semana (Black Friday, Natal, volta às aulas etc.).
- Use a pesquisa para escolher **ângulos**, não para copiar texto. Registre em `pesquisa/AAAA-MM-DD.md` (data da segunda da semana) um resumo curto: concorrentes vistos, tendências, ângulos escolhidos e links.

## Formato dos arquivos

Um arquivo por dia: `posts/AAAA-MM-DD.json` (dois no mesmo dia: `AAAA-MM-DD-1.json`, `-2`). Campo opcional `hora` (9, 12 ou 18; padrão 18): o post sai nesse horário de Brasília. O Instagram não pune mais de um post por dia, mas posts no mesmo dia devem sair espaçados (o segundo às 18h) e nunca ser parecidos entre si.

```json
{
  "caption": "Legenda com \n para quebras de linha.",
  "slides": [ { "t": "cover", "title": "Título com [[marca-texto]] amarelo.", "sub": "Linha de apoio." } ]
}
```

Para filme (o normal):

```json
{
  "filme": "mapa",
  "dados": { "busca": "dentista perto de mim" },
  "falas": { "abre": "Gancho dito pelo narrador.", "porque": "A explicação." },
  "caption": "Legenda"
}
```

`dados` leva os textos que o estilo aceita (veja `D.` no HTML); `falas` é o roteiro da narração (os estilos prontos já trazem o deles, em `filme/voz/estilo`; post novo com ideia nova leva o próprio). Para vídeo pronto: `"video": "arquivo.mp4"` em `assets/`. As lâminas antigas (`slides`) ainda funcionam no código, mas não use: foi o formato reprovado.

## Antes de publicar na fila

1. `node render.mjs AAAA-MM-DD` para cada post (precisa de Chrome e ffmpeg; no Linux use `BROWSER=google-chrome`).
2. Tire quadros do `out/ID/reel.mp4` a cada meio segundo e confira: nada cortado, nada em cima de nada, gancho no primeiro quadro, diferente dos últimos posts.
3. Commit de `posts/`, `pesquisa/` e `filme/` com a mensagem "Semana DD/MM a DD/MM" e push em `main`. O resumo para o dono abre sozinho.
