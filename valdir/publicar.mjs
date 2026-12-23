// Posta os vídeos do Valdir Resolve no Instagram, na Página do Facebook e no TikTok (pelo Buffer) ao mesmo tempo.
//   node valdir/publicar.mjs           -> prepara os posts de hoje, espera a hora e publica
//   node valdir/publicar.mjs --testar  -> manda o vídeo para as redes e PARA antes de publicar
// Cada post é um arquivo em valdir/posts/ (data, hora, aprovado, video, capa_ms, legenda). Só sai com "aprovado": true.
// O vídeo fica num ramo próprio do repositório (campo "video"), no arquivo video.mp4, e vai direto daqui para a Meta.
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
async function criarNoBuffer(p, extra) {
  const video = { url: endereco(p), ...(p.capa_ms ? { metadata: { thumbnailOffset: p.capa_ms } } : {}) };
  const { createPost } = await buffer(`mutation Criar($input: CreatePostInput!) { createPost(input: $input) { __typename ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }`,
    { input: { text: p.legenda, channelId: CANAL, schedulingType: "automatic", assets: [{ video }], ...extra } });
  if (!createPost.post) throw new Error(`Buffer recusou: ${createPost.message ?? createPost.__typename}`);
  return createPost.post;
}

const registro = () => (existsSync(LOG) ? JSON.parse(readFileSync(LOG, "utf8")) : {});
async function anotar(id, rede, valor) {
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
      const comum = { media_type: "REELS", caption: p.legenda, share_to_feed: "true", ...(p.capa_ms ? { thumb_offset: String(p.capa_ms) } : {}) };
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
    link: async (id) => (await ler(id, { fields: "permalink" })).permalink,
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
      await api(`${PAGINA}/video_reels`, { video_id: v, upload_phase: "finish", video_state: "PUBLISHED", description: p.legenda });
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
        try { console.log("tiktok: rascunho", JSON.stringify((await buffer("query Ver($input: PostInput!) { post(input: $input) { status channelId error { message } assets { __typename mimeType source thumbnail } } }", { input: { id: r.id } })).post)); }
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

const quando = (p) => new Date(`${p.data}T${p.hora}:00-03:00`).getTime();
const agora = Date.now(), HORA = 3600e3;
const posts = readdirSync("valdir/posts").filter((f) => f.endsWith(".json")).map((f) => ({ id: f.slice(0, -5), ...JSON.parse(readFileSync(`valdir/posts/${f}`, "utf8")) }));
const feito = registro();
// Pega o que vence na próxima hora e pouco, ou o que atrasou até um dia
const fila = posts.filter((p) => Object.keys(redes).some((r) => !feito[p.id]?.[r]))
  .filter((p) => testar || (p.aprovado === true && quando(p) - agora < 1.3 * HORA && agora - quando(p) < 24 * HORA))
  .sort((a, b) => quando(a) - quando(b));
if (!fila.length) { console.log("nada para postar agora"); process.exit(0); }

let falhou = false;
if (!CHAVE) { delete redes.tiktok; console.log("tiktok: sem BUFFER_API_KEY, pulando"); }
for (const p of fila) {
  git("fetch", "-q", "--depth", "1", "origin", p.video);
  const video = git("show", "FETCH_HEAD:video.mp4");
  console.log(`${p.id}: vídeo com ${(video.length / 1e6).toFixed(1)} MB`);
  // As duas redes recebem o vídeo antes; o publicar das duas acontece junto, na hora marcada
  await Promise.all(Object.entries(redes).map(async ([nome, r]) => {
    if (registro()[p.id]?.[nome]) return;
    p[nome] = null;
    for (let i = 1; i <= 3 && !p[nome]; i++) {
      try { p[nome] = await r.preparar(p, video, i); console.log(`${nome}: vídeo recebido e pronto`); }
      catch (e) { console.error(`${nome}, tentativa ${i}: ${e.message}`); await dorme(15000); }
    }
    if (!p[nome]) falhou = true;
  }));
  if (testar) {
    for (const [n, r] of Object.entries(redes)) console.log(`${n}: trava de repetição ok, ${(await r.jaSaiu(p)) ? "JÁ ESTÁ publicado" : "ainda não publicado"}`);
    console.log(`${p.id}: TESTE, nada foi publicado (programado para ${new Date(quando(p)).toISOString()})`); continue;
  }
  const falta = quando(p) - Date.now();
  if (falta > 0) { console.log(`esperando ${Math.round(falta / 60000)} min até ${p.hora}`); await dorme(falta); }
  const saiu = await Promise.all(Object.entries(redes).filter(([n]) => p[n]).map(async ([nome, r]) => {
    try { const antes = await r.jaSaiu(p); if (antes) { console.log(`${nome}: já estava publicado`); return [nome, antes]; } return [nome, await r.publicar(p, p[nome])]; }
    catch (e) { console.error(`${nome}: ${e.message}`); falhou = true; }
  }));
  for (const s of saiu.filter(Boolean)) await anotar(p.id, ...s);
  for (const [nome, id] of saiu.filter(Boolean)) {
    try { console.log(`${nome}: publicado ${await redes[nome].link(id)}`); } catch (e) { console.error(`${nome}, conferência: ${e.message}`); }
  }
}
process.exit(falhou ? 1 : 0);
