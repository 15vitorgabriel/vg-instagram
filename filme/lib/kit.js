// Base de todos os reels de filme/estilos: linha do tempo, sons, fecho com a logo e a ponte com o render (filme.mjs).
// Um estilo chama Filme({ duracao, trilha, montar(tl, f) {...} }). O render pergunta window.__sons e pede quadro a quadro.
addEventListener("error", (e) => { window.__err = e.message; });
addEventListener("unhandledrejection", (e) => { window.__err = String(e.reason?.stack || e.reason); });
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LOGO = "M0 42L27 42L59 74L133 0L175 42L148 42L133 27L109.5 50.5L130 71L130 53L181 53L133 101L96 64L59 101Z";
const D = window.DADOS || {}; // textos do post (posts/ID.json, campo "dados"); cada estilo tem os seus padrões
function acaso(s) { return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
const letras = (el, cls = "l") => { el = typeof el === "string" ? $(el) : el; el.innerHTML = el.textContent.trim().split(/\s+/).map((p) => `<span style="white-space:nowrap">${[...p].map((c) => `<span class="${cls}" style="display:inline-block">${c}</span>`).join("")}</span>`).join(" "); return $$(`.${cls}`, el); };

function Filme({ duracao, trilha, volume = 0.5, entraTrilha = 0, saiTrilha, montar }) {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.4, ease: "power2.out" } });
  const sons = [], aoQuadro = [];
  const f = {
    tl, sons,
    som: (nome, t, v = 0.6, tom = 1) => sons.push({ nome, t, v, tom }),
    voz: (nome, t, v = 1) => sons.push({ nome, t, v, tom: 1, voz: true }),
    mostra: (s, t) => tl.set(s, { autoAlpha: 1 }, t),
    some: (s, t) => tl.set(s, { autoAlpha: 0 }, t),
    quadro: (fn) => aoQuadro.push(fn),
    // Fecho da marca: a fita desenha o VG, entra "Tecnologia" e a frase. fundo e tinta escolhidos pelo estilo.
    fecho(t, { fundo = "#000", tinta = "#fff", marca = "#ffcc00", destaque = "#ffcc00", voz = true, corte = true } = {}) {
      const wm = document.importNode($("#wm-src")?.content || document.createDocumentFragment(), true);
      $("#palco").insertAdjacentHTML("beforeend", `<div id="fecho" style="background:${fundo};color:${tinta}"><svg viewBox="0 0 181 155.19"><defs><clipPath id="roof"><path d="M-20 -20H201V47H121V121H-20Z"/></clipPath><mask id="mm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="221" height="141"><g fill="none" stroke="#fff"><path id="r1" clip-path="url(#roof)" d="M3 31.5L59 87.5L133 13.5L172 52.5" stroke-width="29"/><path id="r2" d="M92 46.5L143 97.5" stroke-width="29"/><path id="r3" d="M116 104L178 42" stroke-width="62"/></g></mask></defs><path fill="${marca}" mask="url(#mm)" d="${LOGO}"/><g id="wm" fill="${tinta}">${window.PALAVRA}</g></svg><p>Sua empresa no <span style="color:${destaque}">próximo nível.</span></p></div>`);
      tl.set("#fecho", { autoAlpha: 0 }, 0).set("#fecho", { autoAlpha: 1 }, t);
      for (const [id, at, dur, ease] of [["#r1", 0.05, 0.46, "power2.inOut"], ["#r2", 0.41, 0.2, "power1.in"], ["#r3", 0.59, 0.26, "power3.out"]]) {
        const L = $(id).getTotalLength();
        tl.set(id, { strokeDasharray: `${L} ${L * 2}`, strokeDashoffset: L, visibility: "hidden" }, 0).set(id, { visibility: "visible" }, t + at).to(id, { strokeDashoffset: 0, duration: dur, ease }, t + at);
      }
      tl.fromTo("#wm path", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out", stagger: 0.03 }, t + 0.75)
        .fromTo("#fecho p", { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "expo.out" }, t + 1.15);
      f.som("vup", t, 0.5); f.som("baque", t + 0.62, 0.7);
      if (voz) f.voz("assinatura", t + 0.35);
    },
  };
  window.__duration = duracao;
  window.__trilha = trilha ? { nome: trilha, v: volume, de: entraTrilha, ate: saiTrilha ?? duracao } : null;
  window.__seek = (t) => { tl.seek(t, false); for (const fn of aoQuadro) fn(t); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); };
  (async () => {
    await Promise.all(["500 40px 'Inter Tight'", "600 40px 'Inter Tight'", "700 40px 'Inter Tight'", "800 40px 'Inter Tight'"].map((x) => document.fonts.load(x, "Aç")));
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    await montar(tl, f);
    window.__sons = sons;
    tl.set({}, {}, duracao);
    tl.progress(1, true).progress(0, true);
    await window.__seek(0);
    window.__ready = true;
  })();
}
