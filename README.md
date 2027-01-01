# Traíra FC 🐟

Tem gente comprada no seu time. Jogo online de traição e futebol, cada pessoa no próprio celular, de 4 a 16 por sala.

🌐 **Jogar:** https://traira-fc.vercel.app

O **Jogo Comprado** agora faz parte do Traíra FC, com as mesmas regras. O segundo modo é o **Rebaixados**: a turma toda cuida do mesmo clube e tenta não cair, com um possível traidor na diretoria.

🧱 **Todos os jogos da turma:** https://central-da-resenha.vercel.app

## A sala
- **Modo:** Jogo Comprado (4 a 16 pessoas) ou Rebaixados (5 a 16). Dá para trocar na sala de espera.
- **Funções:** quem criou a sala liga e desliga cada uma nos cartões da sala de espera: Paredão, Marcação, Leitura de jogo, Pênalti decisivo, Juiz comprado, Olheiro, CPI e Manchete.
- **Clube:** um dos 40 clubes das Séries A e B ou um clube inventado, com nome e cores da turma.
- **Personagem:** cada pessoa monta o seu numa vitrine que mostra cada opção no próprio boneco. São 14 partes: pele, olhos, boca, marcas, corte e cor do cabelo, barba, chapéus e óculos, joias, detalhes (faixa de capitão, luvas, cachecol, capa), camisa, chuteira, tipo de corpo e comemoração. É só visual, não muda nada no jogo. A camisa é o uniforme nº 1 do clube; com clube inventado, cada um escolhe a estampa. Ele aparece no campo, na sede, no fim e na imagem do grupo.
- **Decoração:** cada pessoa coloca até 3 objetos nas salas da sede e pode mudar a cor das paredes.

## Modo Jogo Comprado
- Uma pessoa é o **técnico**, que todo mundo conhece e nunca é vendido. As outras recebem uma posição e um papel secreto: **ficha limpa** ou **vendido**.
- A temporada tem até 5 jogos. Em cada um, o técnico escala, o elenco aprova ou veta, os titulares decidem em segredo se jogam pra ganhar ou entregam (só os vendidos podem), a partida passa ao vivo e a turma conversa na reunião.
- **Dois tempos:** cada titular faz uma jogada por tempo. Dá para jogar sério, **ficar na cobertura** de alguém (metade da chance de salvar uma entrega na cara), **entregar na cara** ou, com 7 pessoas ou mais, **entregar na surdina** (falha metade das vezes, mas não deixa pista). Só os vendidos entregam, e no máximo uma vez por jogo. No intervalo aparece quantos lances suspeitos houve. Quem cria a sala pode desligar. Testes: `node tests/tempos.js` e a simulação `node tests/equilibrio.js`.
- As vagas que sobram no time ficam com jogadores reais do clube. Eles nunca são vendidos nem aparecem nas manchetes.
- A votação da escalação é anônima: só aparece se ela foi aprovada ou vetada, sem quantos nem quem, na partida e no replay.
- O time vence com **3 vitórias**. Os vendidos vencem com **3 derrotas** ou **5 vetos seguidos**.
- Com 8 pessoas ou mais, o 4º jogo só é perdido com 2 entregas.

Equilíbrio por tamanho do grupo (tabela `AJUSTE`, em `src/comprado-dados.js`):
| Pessoas | Lance suspeito | Juiz comprado | Olheiro e CPI |
|---|---|---|---|
| 4 e 5 | não mostra o setor | sim | não |
| 6 | não mostra o setor | sim | sim |
| 7 e 8 | mostra dois setores, um é o certo | sim | sim |
| 9 ou mais | mostra o setor | não | sim |

Opcionais:
- **Funções das posições:** Paredão, Marcação, Leitura de jogo e Pênalti decisivo, uma vez por temporada. A função de cada pessoa fica à mostra durante a partida toda.
- **Juiz comprado:** só dos vendidos, uma vez por temporada. Derruba o jogo com o vendido no banco, e nem o Paredão nem o pênalti seguram. Fica escondido em "Ver meu papel".
- **Olheiro:** sabe quem são os vendidos. Se o time for campeão, os vendidos podem anular o título acertando quem é o olheiro. Com 7 pessoas ou mais, têm 2 palpites.
- **Manchete do jornal:** diz se há vendido entre duas pessoas. Os vendidos podem plantar até 2 mentiras.
- **CPI das apostas:** se a máfia vencer, o técnico vira o placar se apontar todos os vendidos.

No fim, o **Replay da máfia** conta jogo a jogo quem entregou, quem mentiu e quem desconfiou.

## Modo Rebaixados
- A turma inteira cuida do mesmo clube, que começa em 17º, e tem algumas rodadas para não cair.
- Cada pessoa trabalha em um setor: **Finanças, Futebol, Saúde ou Torcida**. A cada rodada aparece um problema para resolver, com caixa limitado.
- O estado dos setores pesa no resultado do jogo, e a sede vai quebrando ou melhorando na tela.
- Pode haver **traidor** na diretoria sabotando em segredo. Nas reuniões, a turma vota em quem suspeita.
- A votação é anônima, como no Jogo Comprado: só aparece se alguém foi suspenso, sem quantos nem quem votou, na partida e no fim.
- Os botões de sabotagem aparecem para todo mundo, mas só funcionam para o traidor, e a venda do jogo fica em "Ver meu papel". Assim a tela não entrega ninguém.
- A carta na manga de cada um fica à mostra a partida inteira, e há dicas na primeira partida e na sala de espera.
- Os adversários são os clubes reais da Série A.

## Extras
Convite por link ou QR code, chat, modo streamer (esconde o código e o papel), dicas na primeira partida, revanche com um toque, prêmios e imagem do resultado para o grupo.

## Como jogar e novidades 📖
O botão de regras abre o guia do jogo: a partida passo a passo, um exemplo, dicas e as regras completas. O megafone no topo da página inicial mostra o que mudou em cada atualização, com um ponto vermelho enquanto houver novidade não vista.
- `src/guia-texto.js`: os textos do guia deste jogo.
- `src/novidades.json`: a lista de atualizações, da mais nova para a mais antiga. **Toda publicação ganha uma entrada aqui**: `d` é a data, `t` o título e `i` os itens. O `build.py` copia para `docs/novidades.json`, que a Central da Resenha lê.
- `src/guia.js`: a janela, igual nos 9 jogos. Mudou num, copie para os outros.

## Conta e ranking da resenha 🏅
O login (Discord ou Google) é feito uma vez na Central e vale aqui. Quando a partida acaba, o servidor da sala manda o resultado para o servidor de contas, que fica no Prancheta, e a tela mostra os pontos. Sem conta dá para jogar igual, só não pontua.
- `src/placar.js`: diz quem ganhou neste jogo. `src/conta-sala.js` (servidor) e `src/conta.js` (site) são iguais nos jogos com conta: mudou num, copie para os outros.
- A ligação com o Prancheta é interna do Cloudflare (`services`, no `wrangler.jsonc`), sem endereço na internet. **O servidor do Prancheta precisa ser publicado antes**, senão a publicação deste falha.
- As regras dos pontos estão no README do Prancheta. Teste: `node tests/test_contas.js`, lá.

## Logo
Uma traíra com faixa de capitão e uma nota na boca. A marca fica em `src/marca.svg` e o ícone em `src/logo.svg`, com as versões em PNG em `src/icons/`.

## Para mexer no código
- `src/`: tudo o que se edita. `python build.py` gera `docs/index.html` (o site) e `server/worker.js` (as salas). Não edite os gerados à mão.
- `src/comprado.js` e `src/rebaixados.js`: regras de cada modo. `src/engine.js`: a sala, comum aos dois.
- `src/uniformes.js`: uniformes dos 40 clubes, desenhados em vetor, e o código de cada escudo. Os escudos vêm do Transfermarkt; sem internet aparece um desenhado.
- `src/sede.js` e `src/itens.js`: desenho da sede, do campo e dos objetos.
- Modos em breve: a lista `EM_BREVE`, em `src/clubes.js`, bloqueia um modo no site e no servidor. Hoje está vazia: os dois modos estão liberados.
- Testes: `node tests/sala.js`, `node tests/comprado.js 200`, `node tests/equilibrio.js 200 4 8` (mede a % de vitória dos vendidos) e `node tests/rebaixados.js 20 10`.
- O site fica na Vercel (pasta `docs`) e as salas no Cloudflare Workers (`wrangler.jsonc`). O servidor continua com o nome `jogo-comprado-salas`. O endereço antigo, jogo-comprado.vercel.app, leva para o novo (`vercel.json`).

## Visual e modo streamer 🎨
- O visual novo fica em `src/pele.css` e `src/pele.js`, por cima do estilo de base. 
- **Modo streamer:** além do código da sala, cobre o papel, o que só você sabe, as funções, os votos, a delação e o trabalho sujo do Rebaixados. Tocar na tampa mostra por 3 segundos. A lista fica em `src/segredos-lista.js` e o resto em `src/segredo.js`, igual nos jogos que usam. As opções da jogada ficam iguais para todo mundo, então a tela não diz quem está vendido.
