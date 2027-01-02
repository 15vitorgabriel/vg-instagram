// Só leitura: visualizações, curtidas e comentários de cada vídeo publicado (números que já são públicos). Nunca imprime chave.
import { readFileSync } from "node:fs";
const API = "https://graph.facebook.com/v21.0", T = process.env.VALDIR_PAGE_TOKEN, B = (process.env.BUFFER_API_KEY ?? "").trim();
const get = async (p) => (await (await fetch(`${API}/${p}`, { headers: { Authorization: `Bearer ${T}` } })).json());
const buf = async (query, variables) => (await (await fetch("https://api.buffer.com", { method: "POST", headers: { Authorization: `Bearer ${B}`, "Content-Type": "application/json" }, body: JSON.stringify({ query, variables }) })).json());
const erro = (x) => x?.error?.message?.slice(0, 160);
const diz = (...a) => console.log("N|" + a.join("|"));
const conta = await get("17841448050937877?fields=followers_count,media_count"); diz("conta", "instagram", conta.followers_count ?? erro(conta));
const pag = await get("1554191691102427?fields=followers_count"); diz("conta", "facebook", pag.followers_count ?? erro(pag));
const lista = JSON.parse(readFileSync("valdir/publicado.json"));
const tipo = await buf(`{ __type(name: "Post") { fields { name type { name kind ofType { name kind ofType { name } } } } } m: __type(name: "PostMetric") { fields { name } } }`);
diz("buffer", JSON.stringify(tipo.data?.__type?.fields?.map((f) => f.name) ?? tipo.errors?.[0]?.message), JSON.stringify(tipo.data?.m));
for (const [nome, r] of Object.entries(lista)) {
  if (r.instagram) {
    const m = await get(`${r.instagram.id}?fields=like_count,comments_count,permalink,timestamp`);
    const i = await get(`${r.instagram.id}/insights?metric=views,reach,shares,saved`);
    diz("ig", nome, r.instagram.em, m.like_count ?? erro(m), m.comments_count, i.data ? i.data.map((x) => `${x.name}=${x.values[0].value}`).join(" ") : erro(i));
  }
  if (r.facebook) {
    const v = await get(`${r.facebook.id}?fields=views,likes.summary(true).limit(0),comments.summary(true).limit(0)`);
    diz("fb", nome, r.facebook.em, v.views ?? erro(v), v.likes?.summary?.total_count, v.comments?.summary?.total_count);
  }
  if (r.tiktok && B) {
    const p = await buf("query Ver($input: PostInput!) { post(input: $input) { status externalLink metrics { name value } } }", { input: { id: r.tiktok.id } });
    diz("tt", nome, r.tiktok.em, p.data?.post?.externalLink, JSON.stringify(p.data?.post?.metrics ?? p.errors?.[0]?.message));
  }
}
