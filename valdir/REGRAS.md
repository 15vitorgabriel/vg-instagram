# Regras de monetização do Valdir (valem para todo vídeo novo)

O Vitor mandou em 28/12/2026: todos os vídeos têm que cumprir todas as regras necessárias para monetizar. `publicar.mjs` barra o que der para conferir sozinho.

**Conferido pela automação**
- Duração entre 61 e 90 segundos, no `video.mp4` e no `tiktok.mp4`. O TikTok só paga acima de 1 minuto; a API de Reels da Página aceita até 90 s. Mirar em 62 a 70 s.
- 1080x1920, com som e com capa.
- Legenda sem pedir interação: nada de "marca quem", "comenta", "curte", "compartilha", "salva", "segue". A Meta chama de isca de engajamento, não monetiza e reduz o alcance.
- Sem publicidade no vídeo ou na legenda (o TikTok não paga por conteúdo patrocinado).
- Selo de IA ligado nas três redes, porque a narração é voz gerada que parece real. A Meta diz que o selo não reduz o alcance; faltar com ele reduz.

**Conferir ao criar**
- A mesma regra da legenda vale para a fala e para o que aparece escrito no vídeo.
- História, cenário, personagem, música e efeitos próprios. Referência é para observar, nunca copiar. Sem trecho, música, marca ou personagem dos outros, e sem marca-d'água.
- Movimento de verdade o vídeo todo: nada de imagem parada, slides, só texto na tela ou trecho em repetição.
- Sem xingamento, violência, conteúdo sexual, golpe, desinformação ou perigo que alguém possa imitar.
- Não repostar vídeo que já saiu.

**Da conta (só o Vitor confere)**
- TikTok: conta pessoal, 18 anos, 10 mil seguidores e 100 mil visualizações em 30 dias. Só rende vídeo postado depois da aprovação e com mais de 1.000 visualizações válidas.
- Facebook: Página com pelo menos 30 dias; a entrada no programa é por convite.
- Instagram: no Brasil, presentes a partir de 500 seguidores e assinaturas; não paga por visualização.

## Horário fixo (decidido em 02/01/2027 com os números dos 11 primeiros vídeos)
- Instagram 12h, Facebook 18h, TikTok 19h (Brasília). Ler os números de novo: mudar `valdir/numeros-pedido.txt` e dar push (o resultado sai no log de "Números do Valdir").
- As visualizações do TikTok não vêm pelo Buffer: abrir https://www.tiktok.com/embed/@valdirresolve no navegador. Conferir ali também a capa do vídeo do dia (a do 11 não entrou, mesmo com o arquivo certo).
