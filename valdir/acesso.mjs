// Só leitura: diz que tipo de acesso as chaves têm e quais páginas alcançam. Nunca imprime o valor da chave.
import { writeFileSync } from "node:fs";
const API = "https://graph.facebook.com/v21.0", out = {};
const get = async (p, t) => (await (await fetch(`${API}/${p}`, { headers: { Authorization: `Bearer ${t}` } })).json());
for (const k of ["IG_ACCESS_TOKEN", "FB_PAGE_TOKEN"]) {
  const t = process.env[k]; if (!t) { out[k] = "não cadastrada"; continue; }
  const d = (await get(`debug_token?input_token=${encodeURIComponent(t)}`, t)).data ?? {};
  let eu = await get("me?fields=id,name,category", t); if (eu.error) eu = await get("me?fields=id,name", t); const per = (await get("me/permissions", t)).data?.map((x) => `${x.permission}:${x.status}`); const neg = (await get("me/businesses?fields=name", t)).data?.map((x) => x.name); const dbg = await get(`debug_token?input_token=${encodeURIComponent(t)}`, t); const ig = process.env.IG_USER_ID && await get(`${process.env.IG_USER_ID}?fields=username`, t);
  const c = await get("me/accounts?fields=name,id,instagram_business_account{username}&limit=50", t);
  out[k] = { tipo: d.type, app: d.application, valida: d.is_valid, expira: d.expires_at, escopos: d.scopes, erro: d.error?.message, per, neg, dbg: dbg.error?.message, ig: ig?.username ?? ig?.error?.message, id: eu.id, eu: eu.name ?? eu.error?.message, categoria: eu.category,
    paginas: c.data?.map((p) => ({ nome: p.name, id: p.id, insta: p.instagram_business_account?.username })) ?? c.error?.message };
}
writeFileSync("valdir/acesso.json", JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
