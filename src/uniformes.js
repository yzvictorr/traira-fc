/* ===== uniformes e escudos dos 40 clubes =====
   UNIF: [camisa, manga, calção, meião, gola, desenho]. Uniforme nº 1 de 2026, redesenhado em vetor.
   desenho: v = listras de pé, h = faixas deitadas, d = faixas na diagonal; cada uma com cor, largura e posições.
   A camisa vai de -16 a 16 (lado a lado) e de -6 a 24 (gola à barra). O id do escudo é o do Transfermarkt. */
const PT = "#15171a", BR = "#ffffff";
const UNIF = {
  FLA: [PT, PT, BR, "#d5141f", "#d5141f", "h", "#d5141f", 6.4, [3.6, 16]], PAL: ["#04602f", "#04602f", BR, "#04602f", BR],
  FLU: ["#8f1230", "#8f1230", BR, BR, BR, "v", BR, 3.4, [-12, -4, 4, 12], "v", "#00613c", 1.9, [-12, -4, 4, 12]], SAN: [BR, BR, BR, BR, "#c9a227"],
  CRU: ["#1233c4", "#1233c4", BR, BR, "#0b2390"], COR: ["#fbf9f3", "#fbf9f3", PT, BR, PT], BOT: [BR, BR, PT, PT, PT, "v", PT, 3.7, [-15, -7.5, 0, 7.5, 15]],
  VAS: [PT, PT, PT, PT, PT, "d", BR, 7, [0]], BAH: [BR, BR, "#1034b0", "#e01b22", "#1034b0", "d", "#1034b0", 3.6, [1.2], "d", "#e01b22", 3.6, [6]],
  CAM: [BR, PT, PT, PT, BR, "v", PT, 4.2, [-15, -7.5, 0, 7.5, 15]], CAP: ["#c9101c", PT, PT, PT, PT, "d", PT, 4, [-24, -14, -4, 6, 16, 26]],
  INT: ["#e3101a", "#e3101a", BR, BR, BR, "h", BR, 1.1, [-1.6]], SAO: [BR, BR, BR, BR, "#e01b22", "h", "#e01b22", 3.4, [5.6], "h", PT, 3.4, [9.8]],
  RBB: [BR, BR, "#e01b22", BR, "#e01b22", "touro"], GRE: [PT, PT, PT, BR, "#2aa7e8", "v", BR, 5.4, [-11, -3.7, 3.7, 11], "v", "#2aa7e8", 3.8, [-11, -3.7, 3.7, 11]],
  CFC: [BR, "#004d38", PT, "#dcdcdc", "#004d38", "h", "#004d38", 2.3, [6, 9.6]], VIT: ["#e01b22", PT, BR, BR, PT, "v", PT, 6, [-14.5, 0, 14.5]],
  MIR: ["#fdee00", "#fdee00", "#fdee00", "#fdee00", "#0b6b3a"], REM: ["#141b45", "#141b45", BR, BR, BR], CHA: [BR, "#00743f", "#00743f", "#00743f", BR, "v", "#00743f", 4.6, [-13.5, -4.5, 4.5, 13.5]],
  FOR: ["#e01b22", "#1a2fc4", "#1a2fc4", BR, "#1a2fc4", "h", BR, 5.2, [-2, 7, 16], "h", "#1a2fc4", 3.6, [-2, 7, 16]], SPT: ["#d5141f", PT, PT, PT, "#f2c200", "h", PT, 2.9, [-3.8, 2.2, 8.2, 14.2, 20.2]],
  GOI: ["#00563b", "#00563b", BR, "#00563b", BR], VIL: ["#e3101a", "#e3101a", BR, "#e3101a", "#c9a227"], JUV: [BR, BR, BR, BR, "#0a8a3d", "v", "#0a8a3d", 2.8, [-13.5, -8, -2.7, 2.7, 8, 13.5]],
  CRI: [BR, "#fbc200", PT, PT, PT, "h", PT, 5, [-3.5], "h", "#fbc200", 4.4, [2.4], "h", PT, 8, [9.4]], NOV: ["#fbdc00", "#fbdc00", PT, PT, PT, "v", PT, 5.4, [0], "v", PT, 1.6, [-13.6, -4.8, 4.8, 13.6]],
  CRB: [BR, BR, "#e01b22", BR, "#e01b22", "h", "#e01b22", 5.2, [5]], ACG: ["#e01b22", "#e01b22", PT, "#e01b22", PT, "d", PT, 6, [-6, 12]], SBE: ["#f7e600", "#f7e600", PT, PT, PT],
  OPE: [PT, PT, BR, BR, BR, "v", BR, 3.6, [-12.2, -4.1, 4.1, 12.2]], CEA: [PT, PT, PT, PT, BR, "v", BR, 3.4, [-11.6, -3.9, 3.9, 11.6]], CUI: ["#fdea00", "#fdea00", "#007020", "#007020", "#007020", "h", "#1d5a2c", 2.8, [2, 8.5, 15, 21.5]],
  AVA: [BR, "#1140d8", "#1140d8", "#1140d8", "#1140d8", "v", "#1140d8", 4.4, [-12.6, -4.2, 4.2, 12.6]], AME: [PT, "#1fa84a", PT, PT, BR, "v", "#1fa84a", 4.2, [-12.6, -4.2, 4.2, 12.6]],
  BFC: [BR, BR, BR, BR, "#e01b22", "h", "#e01b22", 2.4, [6.8], "h", PT, 2.4, [10.4]], ATH: [PT, PT, PT, PT, PT, "v", BR, 3.6, [-12, -4, 4, 12]],
  NAU: [BR, "#e3101a", BR, BR, "#1a2fc4", "v", "#e3101a", 2.7, [-13.5, -8.1, -2.7, 2.7, 8.1, 13.5]], LON: [BR, "#43a5f5", BR, "#43a5f5", "#43a5f5", "v", "#43a5f5", 7, [-13, 0, 13]], PON: [BR, BR, BR, BR, PT, "d", PT, 6.4, [0]]
};
const ESC_ID = { FLA: 614, PAL: 1023, FLU: 2462, SAN: 221, CRU: 609, COR: 199, BOT: 537, VAS: 978, BAH: 10010, CAM: 330, CAP: 679, INT: 6600, SAO: 585, RBB: 8793, GRE: 210, CFC: 776, VIT: 2125, MIR: 3876, REM: 10997, CHA: 17776, FOR: 10870, SPT: 8718, GOI: 3197, VIL: 5677, JUV: 10492, CRI: 7178, NOV: 37474, CRB: 11449, ACG: 15172, SBE: 16439, OPE: 27214, CEA: 2029, CUI: 28022, AVA: 2035, AME: 2863, BFC: 9030, ATH: 64918, NAU: 2646, LON: 1693, PON: 1134 };
const escURL = s => `https://tmssl.akamaized.net/images/wappen/head/${ESC_ID[s]}.png`;
// as cores do clube levam junto o uniforme e o escudo; clube inventado não tem nenhum dos dois
const coresDe = q => Object.assign([q.a, q.b], q.xi && UNIF[q.s] ? { u: UNIF[q.s], sg: q.s } : {});
/* a imagem só entra depois de carregar; até lá, ou sem internet, fica o escudo desenhado */
const ESC_OK = {}, ESC_64 = {}; let escT = 0;
function escPronto(s) {
  if (!ESC_ID[s]) return false; if (ESC_OK[s] != null) return ESC_OK[s];
  ESC_OK[s] = false; const i = new Image(); i.onload = () => { ESC_OK[s] = true; clearTimeout(escT); escT = setTimeout(render, 80); }; i.src = escURL(s); return false;
}
// para a imagem do grupo, o escudo precisa ir dentro do arquivo
async function escDentro(svg) {
  for (const u of new Set(svg.match(/https:\/\/tmssl[^"]+/g) || [])) {
    if (!ESC_64[u]) try { const b = await (await fetch(u)).blob(); ESC_64[u] = await new Promise(r => { const l = new FileReader(); l.onload = () => r(l.result); l.readAsDataURL(b); }); } catch (e) { ESC_64[u] = "data:,"; }
    svg = svg.split(u).join(ESC_64[u]);
  } return svg;
}
const TORSO = "M-14-6H14L16 24H-16Z";
function estampa(u) {
  let o = ""; for (let i = 5; i < u.length;) {
    if (u[i] === "touro") { o += `<path d="M-9 5C-5 3-3 6 0 6S5 3 9 5C7 9 3 9 0 9.500S-7 9-9 5Z" fill="#e01b22"/><circle cy="7" r="2.600" fill="#ffd200"/>`; i++; continue; }
    const [t, c, w, L] = u.slice(i, i + 4); i += 4;
    o += L.map(x => t === "v" ? `<path d="M${(x * .9).toFixed(1)}-7L${x} 25" stroke="${c}" stroke-width="${w}"/>` : t === "h" ? `<rect x="-17" y="${(x - w / 2).toFixed(1)}" width="34" height="${w}" fill="${c}"/>` : `<path d="M${15 + x}-9L${-17 + x} 27" stroke="${c}" stroke-width="${w}"/>`).join("");
  } return `<g clip-path="url(#tors)">${o}</g>`;
}
// goleiro: camisa lisa de cor que não confunde com o time
const uGol = u => { const f = ["#b7e02c", "#ff8a1f", "#8d6bd6"].find(c => ![u[0], u[1]].some(x => Math.abs(parseInt(x.slice(1, 3), 16) - parseInt(c.slice(1, 3), 16)) + Math.abs(parseInt(x.slice(3, 5), 16) - parseInt(c.slice(3, 5), 16)) < 130)) || "#8d6bd6"; return [f, f, PT, f, PT]; };
/* o uniforme sozinho, grande, com o escudo no peito */
function manto(q) {
  const c = coresDe(q), u = c.u || [q.a, q.a, q.b, q.b, q.b], z = `stroke="${K}" stroke-width="1.6" stroke-linejoin="round"`;
  return `<svg class="manto" viewBox="-31 -11 62 62" role="img" aria-label="Uniforme do ${esc(q.n)}"><path d="M-15 24H15L17 42H3L0 33L-3 42H-17Z" fill="${u[2]}" ${z}/><path d="M-14-6L-28 6L-21 13L-14 6ZM14-6L28 6L21 13L14 6Z" fill="${u[1]}" ${z}/><path d="${TORSO}" fill="${u[0]}"/>${estampa(u)}<path d="${TORSO}" fill="none" ${z}/><path d="M-6.500-6C-4 1.500 4 1.500 6.500-6Z" fill="#f3ead2" stroke="${K}" stroke-width="1"/><path d="M-6.500-6C-4 1.500 4 1.500 6.500-6" fill="none" stroke="${u[4]}" stroke-width="2.200"/><path d="M-7.500-6H-5.500M5.500-6H7.500" stroke="${K}" stroke-width="1.6"/>${escudo(c, q.s, 7.6, 5.2, .1)}</svg>`;
}
