// Só leitura: diz que tipo de acesso as chaves têm e quais páginas alcançam. Nunca imprime o valor da chave.
import { writeFileSync } from "node:fs";
const API = "https://graph.facebook.com/v21.0", out = {};
const get = async (p, t) => (await (await fetch(`${API}/${p}`, { headers: { Authorization: `Bearer ${t}` } })).json());
for (const k of ["IG_ACCESS_TOKEN", "FB_PAGE_TOKEN", "VALDIR_PAGE_TOKEN"]) {
  const t = process.env[k]; if (!t) { out[k] = "não cadastrada"; continue; }
  const d = (await get(`debug_token?input_token=${encodeURIComponent(t)}`, t)).data ?? {};
  let eu = await get("me?fields=id,name,category", t); if (eu.error) eu = await get("me?fields=id,name", t); const per = (await get("me/permissions", t)).data?.map((x) => `${x.permission}:${x.status}`); const neg = (await get("me/businesses?fields=name", t)).data?.map((x) => x.name); const dbg = await get(`debug_token?input_token=${encodeURIComponent(t)}`, t); const ig = process.env.IG_USER_ID && await get(`${process.env.IG_USER_ID}?fields=username`, t);
  const c = await get("me/accounts?fields=name,id,instagram_business_account{username}&limit=50", t);
  out[k] = { tipo: d.type, app: d.application, valida: d.is_valid, expira: d.expires_at, escopos: d.scopes, erro: d.error?.message, per, neg, dbg: dbg.error?.message, ig: ig?.username ?? ig?.error?.message, id: eu.id, eu: eu.name ?? eu.error?.message, categoria: eu.category,
    paginas: c.data?.map((p) => ({ nome: p.name, id: p.id, insta: p.instagram_business_account?.username })) ?? c.error?.message };
}
// Valdir: confere a Página, o Instagram ligado e a cota de publicação (só existe com permissão de publicar)
const v = process.env.VALDIR_PAGE_TOKEN;
if (v) {
  const PG = "1554191691102427", IG = "17841448050937877";
  const pg = await get(`${PG}?fields=name,instagram_business_account{username},is_published`, v);
  const cota = await get(`${IG}/content_publishing_limit?fields=quota_usage,config`, v);
  const reels = await get(`${PG}/video_reels?limit=1`, v);
  const d = (await get(`debug_token?input_token=${encodeURIComponent(v)}`, v)).data ?? {};
  out.VALDIR = { pagina: pg.name ?? pg.error?.message, publicada: pg.is_published, insta: pg.instagram_business_account?.username, cota: cota.data ?? cota.error?.message, reels: reels.data ? "ok" : reels.error?.message, tipo: d.type, expira: d.expires_at === 0 ? "não expira" : d.expires_at, acesso_dados_ate: d.data_access_expires_at, dono: d.profile_id };
}
writeFileSync("valdir/acesso.json", JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
