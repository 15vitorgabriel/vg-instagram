// Base de todos os reels de filme/estilos: linha do tempo, sons, fecho com a logo e a ponte com o render (filme.mjs).
// Um estilo chama Filme({ duracao, trilha, montar(tl, f) {...} }). O render pergunta window.__sons e pede quadro a quadro.
addEventListener("error", (e) => { window.__err = e.message; });
addEventListener("unhandledrejection", (e) => { window.__err = String(e.reason?.stack || e.reason); });
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const LOGO = "M0 42L27 42L59 74L133 0L175 42L148 42L133 27L109.5 50.5L130 71L130 53L181 53L133 101L96 64L59 101Z";
const D = window.DADOS || {}; // textos do post (posts/ID.json, campo "dados"); cada estilo tem os seus padrões
const VOZ = window.VOZ || {}; // falas gravadas (filme/voz/.../falas.json): texto, duração e o tempo de cada palavra
// símbolo do WhatsApp: o mesmo do site da VG (SocialIcons.tsx). Use sempre este, nunca um balão desenhado
const ZAP = `<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>`;
const zap = (lado, estilo = "") => `<svg class="zap" viewBox="-7 -7 38 38" style="width:${lado}px;height:${lado}px;flex:none;${estilo}"><rect x="-7" y="-7" width="38" height="38" rx="8.6" fill="#25d366"/><g fill="#fff">${ZAP}</g></svg>`;
const SETA = `<svg viewBox="0 0 54 54" style="display:block;width:100%"><path d="M8 5L8 42L18 33.5L25 48L32 44.8L25.4 30.8L38.5 30Z" fill="#fff" stroke="#111" stroke-width="2.6" stroke-linejoin="round"/></svg>`; // ponteiro do mouse
const semAcento = (p) => p.normalize("NFD").toLowerCase().replace(/[^a-z0-9]/g, "");
function acaso(s) { return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
const letras = (el, cls = "l") => { el = typeof el === "string" ? $(el) : el; el.innerHTML = el.textContent.trim().split(/\s+/).map((p) => `<span style="white-space:nowrap">${[...p].map((c) => `<span class="${cls}" style="display:inline-block">${c}</span>`).join("")}</span>`).join(" "); return $$(`.${cls}`, el); };

function Filme({ duracao, trilha, volume = 0.5, entraTrilha = 0, saiTrilha, montar }) {
  let fimFilme = duracao, entra = entraTrilha, sai = saiTrilha;
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.4, ease: "power2.out" } });
  const sons = [], aoQuadro = [], fitas = [];
  const f = {
    tl, sons,
    som: (nome, t, v = 0.6, tom = 1) => sons.push({ nome, t, v, tom }),
    voz: (nome, t, v = 1) => sons.push({ nome, t, v, tom: 1, voz: true }),
    mostra: (s, t) => tl.set(s, { autoAlpha: 1 }, t),
    some: (s, t) => tl.set(s, { autoAlpha: 0 }, t),
    quadro: (fn) => aoQuadro.push(fn),
    fim: (t) => (fimFilme = t), // duração do filme, quando ela depende das falas
    trilha: (de, ate) => { entra = de; sai = ate; },
    T: {}, // tempo de cada fala: { i, f }

    // ---------- Narração ----------
    // f.roteiro(0.2, [["abre", 0.3], ["porque", 0.2]]): toca as falas em sequência (nome, pausa depois) e devolve os tempos
    roteiro(t, lista) {
      for (const [nome, pausa = 0.25] of lista) {
        if (!VOZ[nome]) { const texto = D.falas?.[nome] || nome; let k = 0; VOZ[nome] = { texto, palavras: texto.split(/\s+/).map((p) => { const i = k; k += 0.09 + p.length * 0.052; const e = k; if (/[.,:?!]$/.test(p)) k += 0.25; return [p, i, e]; }) }; VOZ[nome].d = k; } // sem gravação: estima
        f.T[nome] = { i: t, f: t + VOZ[nome].d }; f.voz(nome, t); t += VOZ[nome].d + pausa;
      }
      return f.T;
    },
    // instante em que o narrador começa a dizer um trecho: f.em("abre", "duas quadras")
    em(nome, trecho, fim = false) {
      const P = VOZ[nome].palavras, q = trecho.split(/\s+/).map(semAcento), k = P.findIndex((_, i) => q.every((w, j) => P[i + j] && semAcento(P[i + j][0]) === w));
      if (k < 0) throw new Error(`"${trecho}" não está na fala ${nome}`);
      return f.T[nome].i + (fim ? P[k + q.length - 1][2] : P[k][1]);
    },
    // Legenda de todas as falas, em pedaços curtos, com a palavra dita acesa. É texto solto, sem faixa atrás (o dono
    // reprovou a faixa): a cor sai sozinha do fundo da cena. forte: falas em cima de fundo cheio de coisa, saem maiores. sem: falas cujo texto já está escrito na tela
    legendas({ sem = [], forte = [], y = 1368, max: mx = 25, curta = {} } = {}) {
      const L = [];
      for (const nome of Object.keys(f.T)) {
        if (sem.includes(nome)) continue; const max = curta[nome] || mx;
        const frases = [[]]; VOZ[nome].palavras.forEach((p, i, a) => { frases.at(-1).push(p); if (/[.,:?!]$/.test(p[0]) && i < a.length - 1) frases.push([]); });
        for (let i = 0; i < frases.length - 1; i++) { const t = (x) => x.map((p) => p[0]).join(" ").length; if (t(frases[i]) + t(frases[i + 1]) < max - 2 && t(frases[i]) < 9) { frases[i].push(...frases.splice(i + 1, 1)[0]); i--; } } // palavra sozinha gruda na próxima
        for (const fr of frases) {
          const tam = fr.map((p) => p[0]).join(" ").length, n = Math.ceil(tam / max), alvo = tam / n; let bl = [[]], ac = 0;
          for (const p of fr) { if (bl.length < n && ac + p[0].length / 2 >= alvo * bl.length) bl.push([]); bl.at(-1).push(p); ac += p[0].length + 1; }
          for (const b of bl) if (b.length) L.push({ b, i: f.T[nome].i + b[0][1], f: f.T[nome].i + b.at(-1)[2], t0: f.T[nome].i, forte: forte.includes(nome) });
        }
      }
      L.sort((a, b) => a.i - b.i); L.forEach((l, k) => { const px = L[k + 1]; l.f = px && px.i - l.f < 0.5 ? px.i : l.f + 0.3; });
      $("#palco").insertAdjacentHTML("beforeend", `<div id="lg0" style="top:${y}px"><span></span></div>`);
      const cx = $("#lg0"), sp = $("#lg0 span"); let atual = -1, alt = y;
      // fundo da cena que está na frente: o primeiro elemento grande com cor. Fundo confuso? Ponha data-legenda="rgb(17,17,17)" na cena. Imagem embaixo da legenda? data-ly="395" muda a altura dela naquela cena
      const fundoAgora = () => { alt = y; for (const e of document.elementsFromPoint(540, 1530)) { if (e.offsetWidth < 500 || e.offsetHeight < 900) continue; const c = (e.dataset.legenda || getComputedStyle(e).backgroundColor).match(/[\d.]+/g).map(Number); if (c.length < 4 || c[3] > 0.5) { alt = +e.closest("[data-ly]")?.dataset.ly || y; return c; } } return [0, 0, 0]; };
      const cores = ([r, g, b]) => { const claro = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, tinta = claro > 0.62 || (r > 200 && b < 90); return { halo: `rgb(${r},${g},${b})`, base: tinta ? "rgba(17,17,17,.6)" : "#fff", acesa: tinta ? "#111" : "#ffcc00" }; };
      f.quadro((t) => {
        const k = L.findIndex((l) => t >= l.i - 0.04 && t < l.f - 0.04); cx.style.visibility = k < 0 ? "hidden" : "visible"; if (k < 0) return;
        if (k !== atual) { atual = k; sp.className = L[k].forte ? "forte" : ""; sp.innerHTML = `<i>${L[k].b.map((p) => p[0]).join(" ")}</i>` + L[k].b.map((p) => `<b>${p[0]}</b>`).join(" "); }
        const l = L[k], c = cores(fundoAgora()); let on = 0; l.b.forEach((p, i) => { if (t >= l.t0 + p[1] - 0.04) on = i; }); cx.style.top = alt + "px"; const hl = sp.firstChild; hl.style.webkitTextStrokeColor = hl.style.color = c.halo; [...sp.children].slice(1).forEach((e, i) => (e.style.color = i === on ? c.acesa : c.base));
        sp.style.transform = `translateY(${(1 - Math.min(1, (t - l.i + 0.07) / 0.1)) * 16}px)`;
      });
    },

    // ---------- Troca de cena ----------
    // a fita de 45 graus da marca atravessa a tela e revela a cena (que precisa vir depois da anterior no HTML)
    fita(t, sel, cor = "#ffcc00", cor2 = "#fff", dur = 0.55) {
      if (!$("#fx")) $("#palco").insertAdjacentHTML("beforeend", '<svg id="fx"><polygon id="p1"/><polygon id="p2"/></svg>');
      const el = $(sel), band = (a, b) => `${a - 1920},0 ${b - 1920},0 ${b},1920 ${a},1920`; tl.set(el, { autoAlpha: 0 }, 0).set(el, { autoAlpha: 1 }, t); f.som("vuush", t - 0.08, 0.5);
      fitas.push({ el, t, cor, cor2, dur, band });
    },
    corta: (t, sel, v = 0.8) => { tl.set(sel, { autoAlpha: 0 }, 0).set(sel, { autoAlpha: 1 }, t); if (v) f.som("baque", t, v); },

    // Chamada para o WhatsApp: título, símbolo de verdade e o toque. linhas: texto de cada linha do título
    chamada(t, { fundo = "#161616", tinta = "#fff", linhas = ["Chama a gente."], corpo = 150, link = "Link na bio", tLink = t + 0.9, topo = 330, fita: cor } = {}) {
      $("#palco").insertAdjacentHTML("beforeend", `<div class="cheio" id="cta" style="background:${fundo};color:${tinta}"><div class="h" style="position:absolute;left:66px;right:40px;top:${topo}px;font-size:${corpo}px">${linhas.map((l) => `<div class="ln"><span>${l}</span></div>`).join("")}</div><div id="ctal" style="border-color:${tinta}">${zap(196)}<div><small>WhatsApp</small>${link}</div></div><div id="ctas">${SETA}</div></div>`);
      cor ? f.fita(t, "#cta", ...[].concat(cor)) : f.corta(t, "#cta", 0.6);
      tl.fromTo("#cta .ln span", { yPercent: 112 }, { yPercent: 0, duration: 0.45, ease: "expo.out", stagger: 0.12 }, t + 0.12)
        .fromTo("#ctal", { autoAlpha: 0, y: 160 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, tLink)
        .fromTo("#cta .zap", { scale: 0.3, rotation: -30 }, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2.2)" }, tLink + 0.04)
        .fromTo("#ctas", { autoAlpha: 0, x: 260, y: 330 }, { autoAlpha: 1, x: 0, y: 0, duration: 0.45, ease: "power3.out" }, tLink + 0.45).to("#ctas", { scale: 0.8, duration: 0.07, yoyo: true, repeat: 1 }, tLink + 0.98).to("#ctal", { scale: 0.965, duration: 0.07, yoyo: true, repeat: 1 }, tLink + 0.98);
      f.som("pop", tLink + 0.06, 0.6); f.som("clique", tLink + 0.98, 0.8); f.som("plim", tLink + 1.05, 0.35);
    },
    // Fecho da marca: a fita desenha o VG, entra "Tecnologia" e a frase. fundo e tinta escolhidos pelo estilo.
    fecho(t, { fundo = "#000", tinta = "#fff", marca = "#ffcc00", destaque = "#ffcc00", voz = true, corte = true } = {}) {
      const wm = document.importNode($("#wm-src")?.content || document.createDocumentFragment(), true);
      $("#palco").insertAdjacentHTML("beforeend", `<div id="fecho" style="background:${fundo};color:${tinta}"><svg viewBox="0 0 181 155.19"><defs><clipPath id="roof"><path d="M-20 -20H201V47H121V121H-20Z"/></clipPath><mask id="mm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="221" height="141"><g fill="none" stroke="#fff"><path id="r1" clip-path="url(#roof)" d="M3 31.5L59 87.5L133 13.5L172 52.5" stroke-width="29"/><path id="r2" d="M92 46.5L143 97.5" stroke-width="29"/><path id="r3" d="M116 104L178 42" stroke-width="62"/></g></mask></defs><path fill="${marca}" mask="url(#mm)" d="${LOGO}"/><g id="wm" fill="${tinta}">${window.PALAVRA}</g></svg><p>Sua empresa no <span style="color:${destaque}">próximo nível.</span></p></div>`);
      tl.set("#fecho", { autoAlpha: 0 }, 0).set("#fecho", { autoAlpha: 1 }, t);
      for (const [id, at, dur, ease] of [["#r1", 0.05, 0.46, "power2.inOut"], ["#r2", 0.41, 0.2, "power1.in"], ["#r3", 0.59, 0.26, "power3.out"]]) {
        const L = $(id).getTotalLength();
        tl.set(id, { strokeDasharray: `${L} ${L * 2}`, strokeDashoffset: L, visibility: "hidden" }, 0).set(id, { visibility: "visible" }, t + at).to(id, { strokeDashoffset: 0, duration: dur, ease }, t + at);
      }
      tl.fromTo("#wm path", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out", stagger: 0.03 }, t + 0.75);
      // a frase entra junto com a voz, e "próximo nível" bate com ela
      const V0 = t + 0.35, A = VOZ.assinatura?.palavras, sua = V0 + (A?.[2][1] ?? 1.0) - 0.06, hit = V0 + (A?.[5][1] ?? 1.7) - 0.04;
      tl.fromTo("#fecho p", { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "expo.out" }, sua).set("#fecho p span", { display: "inline-block", transformOrigin: "0% 60%", autoAlpha: 0 }, 0).set("#fecho p span", { autoAlpha: 1 }, hit).fromTo("#fecho p span", { scale: 1.22 }, { scale: 1, duration: 0.2, ease: "power4.in", immediateRender: false }, hit)
        .fromTo("#fecho svg", { scale: 1 }, { scale: 1.05, duration: hit + 0.2 - t, ease: "none" }, t).to("#fecho svg", { scale: 1.16, duration: 0.09, ease: "power2.out" }, hit + 0.2).to("#fecho svg", { scale: 1.08, duration: 0.6, ease: "elastic.out(1,0.4)" }, hit + 0.29).to("#fecho p", { scale: 1.07, transformOrigin: "50% 50%", duration: 0.09, yoyo: true, repeat: 1 }, hit + 0.2);
      f.som("vup", t, 0.5); f.som("baque", t + 0.62, 0.7); f.som("sobe", hit - 0.95, 0.45, 1.3); f.som("baque", hit + 0.18, 1.3, 0.85); f.som("baque", hit + 0.2, 0.8, 0.6);
      if (voz) f.voz("assinatura", V0, 1.12);
    },
  };
  aoQuadro.push((t) => {
    let on = false;
    for (const x of fitas) {
      const k = Math.max(0, Math.min(1, (t - x.t) / x.dur)); if (t < x.t) continue; if (k >= 1) { x.el.style.clipPath = "none"; continue; }
      on = true; const e = k * k * (3 - 2 * k), c = -460 + e * 3500; x.el.style.clipPath = `polygon(-9000px 0,${c - 1920}px 0,${c}px 1920px,-9000px 1920px)`;
      $("#p1").setAttribute("points", x.band(c - 2, c + 330)); $("#p1").setAttribute("fill", x.cor); $("#p2").setAttribute("points", x.band(c + 380, c + 410)); $("#p2").setAttribute("fill", x.cor2);
    }
    if ($("#fx")) $("#fx").style.visibility = on ? "visible" : "hidden";
  });
  window.__seek = (t) => { tl.seek(t, false); for (const fn of aoQuadro) fn(t); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); };
  (async () => {
    await Promise.all(["500 40px 'Inter Tight'", "600 40px 'Inter Tight'", "700 40px 'Inter Tight'", "800 40px 'Inter Tight'"].map((x) => document.fonts.load(x, "Aç")));
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    await montar(tl, f);
    window.__sons = sons; window.__duration = Math.round(fimFilme * 30) / 30;
    window.__trilha = trilha ? { nome: trilha, v: volume, de: entra, ate: sai ?? fimFilme - 0.4 } : null;
    tl.set({}, {}, fimFilme);
    tl.progress(1, true).progress(0, true);
    await window.__seek(0);
    window.__ready = true;
  })();
}
