// Posta os vídeos do Valdir Resolve no Instagram, na Página do Facebook e no TikTok (pelo Buffer) ao mesmo tempo.
//   node valdir/publicar.mjs           -> prepara os posts de hoje, espera a hora e publica
//   node valdir/publicar.mjs --testar  -> manda o vídeo para as redes e PARA antes de publicar
// Cada post é um arquivo em valdir/posts/ (data, hora, horas, aprovado, video, capa_ms, legenda). Só sai com "aprovado": true.
// "hora" vale para as três redes; "horas" (opcional) dá um horário próprio para cada uma: {"instagram":"12:00","tiktok":"15:00"}.
// "capa" é a imagem da capa (Instagram e Facebook). O TikTok só aceita um quadro do próprio vídeo: por isso ele recebe outra cópia
// (tiktok.mp4 no mesmo ramo), com a capa nos últimos 0,3 s, e "capa_tiktok_ms" aponta para ela. Sem "capa", vale o quadro capa_ms.
// O vídeo fica num ramo próprio do repositório (campo "video"), no arquivo video.mp4, e vai direto daqui para a Meta.
// Regras de monetização (valdir/REGRAS.md): vídeo fora delas não sai. O selo de IA vai ligado nas três redes, porque a voz é gerada ("selo_ia": false desliga).
// O que já saiu fica em valdir/publicado.json, gravado logo depois de cada rede, para nunca sair duas vezes.
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";

const API = "https://graph.facebook.com/v21.0", PAGINA = "1554191691102427", INSTA = "17841448050937877";
const T = process.env.VALDIR_PAGE_TOKEN, testar = process.argv.includes("--testar"), LOG = "valdir/publicado.json";
if (!T) throw new Error("falta VALDIR_PAGE_TOKEN");
const dorme = (ms) => new Promise((r) => setTimeout(r, ms));
const git = (...a) => execFileSync("git", a, { stdio: ["ignore", "pipe", "pipe"], maxBuffer: 3e8 });

async function api(rota, params = {}, method = "POST") {
  const url = new URL(`${API}/${rota}`), init = { method, headers: { Authorization: `Bearer ${T}` } };
  if (method === "GET") for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  else init.body = new URLSearchParams(params);
  const res = await fetch(url, init), body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) throw new Error(`${rota}: ${JSON.stringify(body.error ?? res.status)}`);
  return body;
}
const ler = (rota, params) => api(rota, params, "GET");
async function enviar(url, video) {
  const res = await fetch(url, { method: "POST", headers: { Authorization: `OAuth ${T}`, offset: "0", file_size: String(video.length) }, body: video });
  const txt = await res.text();
  if (!res.ok || /"success":\s*false/.test(txt)) throw new Error(`envio do vídeo: ${txt.slice(0, 400)}`);
}

// TikTok sai pelo Buffer (a API do próprio TikTok só postaria em privado). Mesma chave da VG, mas só neste canal, o do Valdir.
const CANAL = "6b2c06dd01be4a856ccbe024", CHAVE = (process.env.BUFFER_API_KEY ?? "").trim();
async function buffer(query, variables) {
  const res = await fetch("https://api.buffer.com", { method: "POST", headers: { Authorization: `Bearer ${CHAVE}`, "Content-Type": "application/json" }, body: JSON.stringify({ query, variables }) });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.errors) throw new Error(`Buffer ${res.status}: ${JSON.stringify(body.errors ?? body).slice(0, 600)}`);
  return body.data;
}
const endereco = (p) => `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/${p.video}/video.mp4`;
const enderecoCapa = (p) => `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/valdir-voz/${p.capa}`;
// Troca a capa de um vídeo da Página (funciona também em vídeo que já saiu) e confere se ela ficou como a preferida
async function capaNoFacebook(p, id) {
  const f = new FormData(); f.set("is_preferred", "true"); f.set("source", new Blob([readFileSync(p.capa)], { type: "image/jpeg" }), "capa.jpg");
  const res = await fetch(`${API}/${id}/thumbnails`, { method: "POST", headers: { Authorization: `Bearer ${T}` }, body: f }), txt = await res.text();
  if (!res.ok || !/"success":\s*true|"id"/.test(txt)) throw new Error(`capa: ${txt.slice(0, 300)}`);
  await dorme(5000);
  const t = (await ler(`${id}/thumbnails`, { fields: "id,is_preferred,width,height,uri" })).data ?? [];
  console.log(`facebook: capa trocada em ${p.id} ${JSON.stringify(t.filter((x) => x.is_preferred).map((x) => `${x.width}x${x.height} ${x.uri}`))}`);
}
// ---- Trava de monetização ----
const MIN = 61, MAX = 90; // TikTok só paga acima de 1 minuto; a API de Reels da Página vai até 90 s
const ISCA = /(^|[\n.!?:👇]\s*)(marca|marque|comenta|comente|curte|curta|compartilha|compartilhe|salva|salve|segue|siga|manda|mande|vota|vote)(?![\p{L}])/iu;
function caixas(b, ini, fim) { const r = []; for (let i = ini; i + 8 <= fim; ) { let t = b.readUInt32BE(i), h = 8; if (t === 1) { t = Number(b.readBigUInt64BE(i + 8)); h = 16; } if (t === 0) t = fim - i; if (t < h) break; r.push([b.toString("latin1", i + 4, i + 8), i + h, Math.min(i + t, fim)]); i += t; } return r; }
export function medir(b) {
  const moov = caixas(b, 0, b.length).find((c) => c[0] === "moov"); if (!moov) throw new Error("vídeo sem cabeçalho");
  const dentro = caixas(b, moov[1], moov[2]), m = dentro.find((c) => c[0] === "mvhd")[1], v1 = b[m] === 1;
  const seg = v1 ? Number(b.readBigUInt64BE(m + 24)) / b.readUInt32BE(m + 20) : b.readUInt32BE(m + 16) / b.readUInt32BE(m + 12);
  let larg = 0, alt = 0, som = false;
  for (const t of dentro.filter((c) => c[0] === "trak")) { const k = caixas(b, t[1], t[2]).find((c) => c[0] === "tkhd"), w = b.readUInt32BE(k[2] - 8) / 65536, h = b.readUInt32BE(k[2] - 4) / 65536; if (w) { larg = w; alt = h; } else som = true; }
  return { seg, larg, alt, som };
}
function foraDaRegra(p, arquivos) {
  const e = [];
  for (const [nome, b] of Object.entries(arquivos)) {
    const m = medir(b); console.log(`${p.id}: ${nome} com ${m.seg.toFixed(1)} s, ${m.larg}x${m.alt}`);
    if (m.seg < MIN) e.push(`${nome} tem ${m.seg.toFixed(1)} s, o mínimo é ${MIN}`);
    if (m.seg > MAX) e.push(`${nome} tem ${m.seg.toFixed(1)} s, o máximo é ${MAX}`);
    if (m.larg !== 1080 || m.alt !== 1920) e.push(`${nome} não é 1080x1920`);
    if (!m.som) e.push(`${nome} está sem som`);
  }
  const isca = p.legenda.match(ISCA); if (isca) e.push(`a legenda pede interação ("${isca[2]}"), e a Meta não monetiza isso`);
  if (/#(publi|ad|publicidade|parceriapaga)\b/i.test(p.legenda)) e.push("publicidade não entra no programa do TikTok");
  if (!p.capa) e.push("falta a capa");
  return e;
}
const selo = (p) => p.selo_ia !== false;

async function criarNoBuffer(p, extra) {
  const ms = p.capa_tiktok_ms ?? p.capa_ms;
  const video = { url: p.capa_tiktok_ms ? endereco(p).replace(/video\.mp4$/, "tiktok.mp4") : endereco(p), ...(ms ? { metadata: { thumbnailOffset: ms } } : {}) };
  const { createPost } = await buffer(`mutation Criar($input: CreatePostInput!) { createPost(input: $input) { __typename ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }`,
    { input: { text: p.legenda, channelId: CANAL, schedulingType: "automatic", assets: [{ video }], metadata: { tiktok: { isAiGenerated: selo(p) } }, ...extra } });
  if (!createPost.post) throw new Error(`Buffer recusou: ${createPost.message ?? createPost.__typename}`);
  return createPost.post;
}

const registro = () => (existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : {});
let vez = Promise.resolve(); // uma gravação de cada vez, porque cada rede publica na sua hora
const anotar = (...a) => (vez = vez.then(() => gravar(...a)).catch((e) => console.error(`registro: ${e.message}`)));
async function gravar(id, rede, valor) {
  const r = registro(); (r[id] ??= {})[rede] = { id: valor, em: new Date().toISOString() };
  writeFileSync(LOG, JSON.stringify(r, null, 1) + "\n");
  if (!process.env.GITHUB_ACTIONS) return;
  git("add", LOG); git("commit", "-m", `Valdir: publicado ${id} (${rede})`);
  for (let i = 0; i < 6; i++) { try { git("pull", "--rebase", "-q", "origin", "valdir-voz"); git("push", "-q", "origin", "HEAD:valdir-voz"); return; } catch { await dorme(4000); } }
  console.error("não consegui guardar o registro; a conferência na própria rede evita repetir");
}

// Segunda trava contra repetição: olha os últimos posts da própria rede e procura a mesma legenda
const igual = (a, b) => (a ?? "").replace(/\s+/g, " ").trim() === b.replace(/\s+/g, " ").trim();
const redes = {
  instagram: {
    jaSaiu: async (p) => (await ler(`${INSTA}/media`, { fields: "id,caption", limit: "15" })).data.find((m) => igual(m.caption, p.legenda))?.id,
    async preparar(p, video, tentativa) {
      const comum = { media_type: "REELS", caption: p.legenda, share_to_feed: "true", ...(selo(p) ? { is_ai_generated: "true" } : {}), ...(p.capa && tentativa !== 3 ? { cover_url: enderecoCapa(p) } : p.capa_ms ? { thumb_offset: String(p.capa_ms) } : {}) };
      // Caminho 1: o Instagram busca o vídeo no endereço público do ramo. Caminho 2: envio direto daqui.
      let c;
      if (tentativa !== 2) c = await api(`${INSTA}/media`, { ...comum, video_url: endereco(p) });
      else {
        c = await api(`${INSTA}/media`, { ...comum, upload_type: "resumable" });
        try { await enviar(c.uri ?? `https://rupload.facebook.com/ig-api-upload/v21.0/${c.id}`, video); }
        catch (e) { throw new Error(`${e.message} | ${JSON.stringify(await ler(c.id, { fields: "status_code,status" }).catch((x) => x.message))}`); }
      }
      for (let i = 0; i < 100; i++) {
        const s = await ler(c.id, { fields: "status_code,status" });
        if (s.status_code === "FINISHED") return c.id;
        if (["ERROR", "EXPIRED"].includes(s.status_code)) throw new Error(`Instagram recusou o vídeo: ${s.status}`);
        await dorme(4000);
      }
      throw new Error("Instagram demorou demais para processar");
    },
    publicar: async (p, c) => (await api(`${INSTA}/media_publish`, { creation_id: c })).id,
    async link(id) {
      try { console.log(`instagram: selo de IA ${JSON.stringify((await ler(id, { fields: "is_ai_generated" })).is_ai_generated)}`); } catch (e) { console.log(`instagram: não deu para ler o selo: ${e.message}`); }
      return (await ler(id, { fields: "permalink" })).permalink;
    },
  },
  facebook: {
    jaSaiu: async (p) => (await ler(`${PAGINA}/video_reels`, { fields: "id,description", limit: "15" })).data.find((m) => igual(m.description, p.legenda))?.id,
    async preparar(p, video) {
      const { video_id, upload_url } = await api(`${PAGINA}/video_reels`, { upload_phase: "start" });
      await enviar(upload_url ?? `https://rupload.facebook.com/video-upload/v21.0/${video_id}`, video);
      for (let i = 0; i < 30; i++) {
        const s = (await ler(video_id, { fields: "status" })).status;
        if (s?.uploading_phase?.status === "complete") return video_id;
        if (s?.video_status === "error") throw new Error(`Facebook recusou o vídeo: ${JSON.stringify(s)}`);
        await dorme(4000);
      }
      throw new Error("Facebook não confirmou o recebimento do vídeo");
    },
    async publicar(p, v) {
      await api(`${PAGINA}/video_reels`, { video_id: v, upload_phase: "finish", video_state: "PUBLISHED", description: p.legenda, ...(selo(p) ? { is_ai_generated: "true" } : {}) });
      return v;
    },
    async link(id) {
      for (let i = 0; i < 75; i++) {
        const v = await ler(id, { fields: "status,permalink_url" }), s = v.status;
        if (s?.publishing_phase?.status === "complete" || s?.video_status === "ready") return `https://www.facebook.com${v.permalink_url}`;
        if (s?.video_status === "error") throw new Error(`Facebook: ${JSON.stringify(s)}`);
        await dorme(4000);
      }
      return "ainda processando";
    },
  },
  tiktok: {
    async jaSaiu(p) {
      const org = (await buffer("query { account { organizations { id } } }")).account.organizations[0].id;
      const { posts } = await buffer(`query Ver($input: PostsInput!) { posts(first: 20, input: $input) { edges { node { id text status } } } }`, { input: { organizationId: org, filter: { channelIds: [CANAL] } } });
      return posts.edges.map((e) => e.node).find((n) => igual(n.text, p.legenda) && !["draft", "error"].includes(n.status))?.id;
    },
    // Confere o canal antes da hora; no teste, cria um rascunho igual ao post de verdade e apaga
    async preparar(p) {
      const { channel } = await buffer("query Canal($input: ChannelInput!) { channel(input: $input) { name service isDisconnected } }", { input: { id: CANAL } });
      if (channel.name !== "valdirresolve" || channel.service !== "tiktok" || channel.isDisconnected) throw new Error(`canal do TikTok errado ou desconectado: ${JSON.stringify(channel)}`);
      if (testar) {
        const r = await criarNoBuffer(p, { mode: "addToQueue", saveToDraft: true });
        try { console.log("tiktok: rascunho", JSON.stringify((await buffer("query Ver($input: PostInput!) { post(input: $input) { status channelId metadata { ... on TiktokPostMetadata { isAiGenerated } } error { message } assets { __typename mimeType source thumbnail } } }", { input: { id: r.id } })).post)); }
        catch (e) { console.log(`tiktok: rascunho sem detalhe: ${e.message}`); }
        const d = await buffer("mutation Apagar($input: DeletePostInput!) { deletePost(input: $input) { __typename } }", { input: { id: r.id } });
        console.log(`tiktok: rascunho apagado (${d.deletePost.__typename})`);
      }
      return CANAL;
    },
    publicar: async (p) => (await criarNoBuffer(p, { mode: "shareNow" })).id,
    async link(id) {
      for (let i = 0; i < 75; i++) {
        const { post } = await buffer("query Ver($input: PostInput!) { post(input: $input) { status externalLink error { message } } }", { input: { id } });
        if (post.status === "sent") return post.externalLink ?? "(sem link ainda)";
        if (post.status === "error") throw new Error(`o TikTok recusou: ${post.error?.message}`);
        await dorme(4000);
      }
      return "ainda processando";
    },
  },
};

const HORA = 3600e3, JANELA = 5.2 * HORA; // a rodada pode começar até 5 horas antes: prepara tudo e espera a hora de cada rede
const quando = (p, rede) => new Date(`${p.data}T${p.horas?.[rede] ?? p.hora}:00-03:00`).getTime();
const agora = Date.now();
const posts = readdirSync("valdir/posts").filter((f) => f.endsWith(".json")).map((f) => ({ id: f.slice(0, -5), ...JSON.parse(readFileSync(`valdir/posts/${f}`, "utf8")) }));
if (!CHAVE) { delete redes.tiktok; console.log("tiktok: sem BUFFER_API_KEY, pulando"); }
const feito = registro();
// Redes de cada post que vencem nas próximas horas, ou que atrasaram até um dia
const vence = (p, r) => !feito[p.id]?.[r] && (testar || (p.aprovado === true && quando(p, r) - agora < JANELA && agora - quando(p, r) < 24 * HORA));
const fila = posts.map((p) => ({ ...p, redes: Object.keys(redes).filter((r) => vence(p, r)) })).filter((p) => p.redes.length);
// Capas do Facebook que faltam em vídeos que já saíram
for (const p of testar ? [] : posts.filter((p) => p.capa && feito[p.id]?.facebook && !feito[p.id].capa_facebook)) {
  try { await capaNoFacebook(p, feito[p.id].facebook.id); await anotar(p.id, "capa_facebook", p.capa); } catch (e) { console.error(`${p.id}, facebook, ${e.message}`); }
}
if (!fila.length) { await vez; console.log("nada para postar agora"); process.exit(0); }

let falhou = false;
async function cuidar(p) {
  git("fetch", "-q", "--depth", "1", "origin", p.video);
  const video = git("show", "FETCH_HEAD:video.mp4");
  console.log(`${p.id}: vídeo com ${(video.length / 1e6).toFixed(1)} MB`);
  const erros = foraDaRegra(p, { "video.mp4": video, ...(p.capa_tiktok_ms ? { "tiktok.mp4": git("show", "FETCH_HEAD:tiktok.mp4") } : {}) });
  if (erros.length) { console.error(`${p.id}: BARRADO pelas regras de monetização: ${erros.join("; ")}`); falhou = true; return; }
  // Cada rede recebe o vídeo antes e publica sozinha na hora dela; o problema de uma não segura as outras
  await Promise.all(p.redes.map(async (nome) => {
    const r = redes[nome]; let pronto = null;
    for (let i = 1; i <= 3 && !pronto; i++) {
      try { pronto = await r.preparar(p, video, i); console.log(`${nome}: vídeo recebido e pronto`); }
      catch (e) { console.error(`${nome}, tentativa ${i}: ${e.message}`); await dorme(15000); }
    }
    if (!pronto) { falhou = true; return; }
    const hora = new Date(quando(p, nome)).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
    if (testar) { console.log(`${nome}: trava de repetição ok, ${(await r.jaSaiu(p)) ? "JÁ ESTÁ publicado" : "ainda não publicado"}; programado para ${hora}`); return; }
    const falta = quando(p, nome) - Date.now();
    if (falta > 0) { console.log(`${nome}: esperando ${Math.round(falta / 60000)} min, até ${hora}`); await dorme(falta); }
    try {
      let id = await r.jaSaiu(p);
      if (id) console.log(`${nome}: já estava publicado`);
      else try { id = await r.publicar(p, pronto); } catch (e) {
        // O envio pode ter vencido na espera: confere se não saiu mesmo assim e tenta mais uma vez, com o vídeo mandado de novo
        console.error(`${nome}, publicar: ${e.message}`); await dorme(30000);
        id = (await r.jaSaiu(p)) ?? (await r.publicar(p, await r.preparar(p, video, 1)));
      }
      await anotar(p.id, nome, id);
      try { console.log(`${nome}: publicado ${await r.link(id)}`); if (nome === "facebook" && p.capa) { await capaNoFacebook(p, id); await anotar(p.id, "capa_facebook", p.capa); } } catch (e) { console.error(`${nome}, conferência: ${e.message}`); }
    } catch (e) { console.error(`${nome}: ${e.message}`); falhou = true; }
  }));
  if (testar) console.log(`${p.id}: TESTE, nada foi publicado`);
}
// Um post com problema não atrapalha o outro
await Promise.all(fila.map((p) => cuidar(p).catch((e) => { console.error(`${p.id}: ${e.message}`); falhou = true; })));
await vez;
process.exit(falhou ? 1 : 0);
