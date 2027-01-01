/* ===== Jogo Comprado: números, posições e funções (servidor e tela) ===== */
// titulares por jogo e número de vendidos, pelo número de jogadores de linha (todo mundo menos o técnico)
const SIZES = { 3: [2, 2, 2, 2, 2], 4: [3, 3, 3, 3, 3], 5: [2, 3, 2, 3, 3], 6: [2, 3, 4, 3, 4], 7: [2, 3, 3, 4, 4], 8: [3, 4, 4, 5, 5], 9: [3, 4, 4, 5, 5], 10: [3, 4, 5, 5, 6] };
const NBAD = { 3: 1, 4: 1, 5: 2, 6: 2, 7: 3, 8: 3, 9: 3, 10: 4, 11: 4, 12: 5, 13: 5, 14: 5, 15: 5 };
// equilíbrio por tamanho do grupo (jogadores de linha), medido com node tests/equilibrio.js
// dica: 0 não mostra o setor do lance suspeito, 1 mostra dois setores e só um é o certo, 2 mostra o setor
// cpi e olh: se o grupo tem CPI e olheiro. juiz: se os vendidos têm o Juiz comprado. pal: palpites na delação do olheiro
const AJUSTE = { 3: { dica: 0, cpi: 0, olh: 0, juiz: 1, pal: 1 }, 4: { dica: 0, cpi: 0, olh: 0, juiz: 1, pal: 1 }, 5: { dica: 0, cpi: 1, olh: 1, juiz: 1, pal: 1 }, 6: { dica: 1, cpi: 1, olh: 1, juiz: 1, pal: 2 }, 7: { dica: 1, cpi: 1, olh: 1, juiz: 1, pal: 2 }, 8: { dica: 2, cpi: 1, olh: 1, juiz: 0, pal: 2 }, 9: { dica: 2, cpi: 1, olh: 1, juiz: 0, pal: 2 }, 10: { dica: 2, cpi: 1, olh: 1, juiz: 0, pal: 2 } };
// 4-3-3: posição, setor (g goleiro, d defesa, m meio, a ataque) e lugar no campinho (x, y em %)
const POS = [
  { k: "GOL", n: "Goleiro", s: "g", x: 50, y: 90 }, { k: "LD", n: "Lateral-direito", s: "d", x: 84, y: 70 }, { k: "ZAG", n: "Zagueiro", s: "d", x: 62, y: 76 },
  { k: "ZAG", n: "Zagueiro", s: "d", x: 38, y: 76 }, { k: "LE", n: "Lateral-esquerdo", s: "d", x: 16, y: 70 }, { k: "VOL", n: "Volante", s: "m", x: 50, y: 58 },
  { k: "MEI", n: "Meia", s: "m", x: 72, y: 46 }, { k: "MEI", n: "Meia", s: "m", x: 28, y: 46 }, { k: "PD", n: "Ponta-direita", s: "a", x: 82, y: 22 },
  { k: "CA", n: "Centroavante", s: "a", x: 50, y: 14 }, { k: "PE", n: "Ponta-esquerda", s: "a", x: 18, y: 22 }];
const SETOR = { g: "gol", d: "defesa", m: "meio-campo", a: "ataque" };
// funções (modo "Funções"): uma vez por temporada, pelo setor da posição
const FUN = {
  g: { k: "par", n: "Paredão", d: "Se você for titular, ative antes do jogo: a primeira entrega daquele jogo é anulada." },
  d: { k: "mar", n: "Marcação", d: "Na reunião, escolha alguém que jogou o último jogo: você vê em segredo se ele jogou pra ganhar ou entregou." },
  m: { k: "lei", n: "Leitura de jogo", d: "Na reunião, escolha duas pessoas: você descobre em segredo se tem pelo menos um vendido entre elas." },
  a: { k: "pen", n: "Pênalti decisivo", d: "Se você for titular, ative antes do jogo: se o time perder por uma entrega só, você cobra um pênalti (50%) pra virar." }
};
// função extra dos vendidos em grupo pequeno: uma vez por temporada, somando todos eles
const JUIZ = { k: "juiz", n: "Juiz comprado", d: "Uma vez por temporada, o juiz derruba um jogo por você. Vale no primeiro jogo em que você ficar no banco, Paredão e pênalti não param o juiz, e ninguém sabe se foi ele ou alguém em campo." };
/* dois tempos (opção "lan"): cada titular faz uma jogada secreta por tempo.
   Na cara sempre dá certo, se ninguém estiver na cobertura, e deixa a pista do setor. Na surdina é na sorte, mas não deixa pista.
   Cada vendido só entrega uma vez por jogo, então insistir não derruba o jogo duas vezes. Chances medidas com tests/equilibrio.js */
const LANCE = { surdina: .5, cobre: .5 };
if (typeof module !== "undefined") module.exports = { SIZES, NBAD, AJUSTE, POS, SETOR, FUN, JUIZ, LANCE };
