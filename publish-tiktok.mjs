// Publica o mesmo vídeo do dia no TikTok da VG, pelo Buffer (a API do próprio TikTok só postaria em privado).
//
//   node publish-tiktok.mjs 2026-01-04     -> publica posts/<data>.json (só vídeo)
//   node publish-tiktok.mjs --testar URL   -> cria um RASCUNHO no Buffer com o vídeo da URL e apaga; nada é publicado
//
// Variáveis: BUFFER_API_KEY (chave do Buffer, vale até 23/12/2027) e MEDIA_BASE_URL. Sem a chave, não faz nada.
// Registro em tiktok.json: o que já saiu não sai de novo.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const CANAL = "6b2be16101be4a856cc8f6eb";
const { BUFFER_API_KEY, MEDIA_BASE_URL } = process.env;
const [arg, urlTeste] = process.argv.slice(2);
const teste = arg === "--testar";
const situacao = arg === "--situacao";
if (!teste && !situacao && !/^\d{4}-\d{2}-\d{2}(-[a-z0-9]+)?$/.test(arg ?? "")) throw new Error("uso: node publish-tiktok.mjs AAAA-MM-DD | --testar URL");
if (!BUFFER_API_KEY) {
  if (teste) throw new Error("o secret BUFFER_API_KEY não está cadastrado");
  console.log("TikTok: sem BUFFER_API_KEY, pulando"); process.exit(0);
}

// chave colada errada (bolinhas da tela, espaço, quebra de linha no meio) dava um erro incompreensível
const CHAVE = BUFFER_API_KEY.trim();
if (!/^[\x21-\x7e]+$/.test(CHAVE)) { console.error("TikTok: o BUFFER_API_KEY foi colado errado (tem bolinhas, espaço ou outro caractere estranho). Copie a chave pelo botão de copiar do Buffer."); process.exit(1); }

async function gql(query, variables) {
  const res = await fetch("https://api.buffer.com", {
    method: "POST",
    headers: { Authorization: `Bearer ${CHAVE}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.errors) throw new Error(`Buffer ${res.status}: ${JSON.stringify(body.errors ?? body)}`);
  return body.data;
}

async function criar(text, url, extra) {
  const { createPost } = await gql(
    `mutation Criar($input: CreatePostInput!) { createPost(input: $input) {
       __typename ... on PostActionSuccess { post { id status } } ... on MutationError { message } } }`,
    { input: { text, channelId: CANAL, schedulingType: "automatic", assets: [{ video: { url } }], ...extra } });
  if (!createPost.post) throw new Error(`Buffer recusou: ${createPost.__typename}: ${createPost.message}`);
  return createPost.post;
}

if (teste) {
  const post = await criar("Teste do robô (rascunho, não publicar)", urlTeste, { mode: "addToQueue", saveToDraft: true });
  console.log(`TikTok: rascunho criado (${post.id}, status ${post.status}); nada foi publicado`);
  const apagado = await gql(`mutation Apagar($input: DeletePostInput!) { deletePost(input: $input) { __typename } }`, { input: { id: post.id } });
  console.log(`TikTok: rascunho apagado (${apagado.deletePost.__typename})`);
  process.exit(0);
}

// --situacao <id>: pergunta ao Buffer se o envio saiu, sem publicar nada
if (situacao) {
  const { post } = await gql(`query Ver($input: PostInput!) { post(input: $input) { status externalLink error { message } } }`, { input: { id: urlTeste } });
  console.log(`TikTok: status ${post.status}; link ${post.externalLink ?? "-"}; erro ${post.error?.message ?? "-"}`);
  process.exit(0);
}

const logFile = path.join(here, "tiktok.json");
const log = existsSync(logFile) ? JSON.parse(readFileSync(logFile, "utf8")) : {};
if (log[arg]) { console.log(`TikTok: ${arg} já publicado`); process.exit(0); }
const dados = JSON.parse(readFileSync(path.join(here, "posts", `${arg}.json`), "utf8"));
if (dados.aprovado !== true) throw new Error(`${arg} não tem o ok do dono`);
if (!(dados.video || dados.reel || dados.filme) || dados.story) { console.log(`TikTok: ${arg} não é vídeo, pulando`); process.exit(0); }
if (!MEDIA_BASE_URL) throw new Error("falta MEDIA_BASE_URL");
const post = await criar(dados.caption, `${MEDIA_BASE_URL.replace(/\/$/, "")}/${arg}/reel.mp4`, { mode: "shareNow" });
log[arg] = { id: post.id, at: new Date().toISOString() };
writeFileSync(logFile, JSON.stringify(log, null, 2) + "\n");
console.log(`TikTok: enviado ${arg}: ${post.id} (${post.status})`);
