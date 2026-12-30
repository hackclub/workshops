---
title: "Faça seu primeiro jogo Sprig!"
description: "Comece e construa um jogo Sprig"
lang: "pt-BR"
source: "https://workshops.hackclub.com/make_a_sprig_game/pt-br/"
authors:
  - { name: "leomcelroy", github: "leomcelroy" }
  - { name: "LucasHT22", github: "LucasHT22" }
---

Vamos fazer nosso primeiro jogo no Sprig!

[Sprig](https://sprig.hackclub.com/) é um motor de jogos do Hack Club. O editor roda no navegador e já vem com ferramentas para desenhar e compor músicas.

Vamos montar um quebra-cabeça em que o jogador empurra caixas. Abra o [Sprig](https://sprig.hackclub.com/), crie um jogo e apague o código de exemplo. Quando um trecho repetir o que você já escreveu, substitua o trecho anterior para não declarar a mesma variável duas vezes.

[![Editor Sprig](https://cdn.hackclub.com/019c5a96-7af0-748c-94f7-948fbd547334/screenshot_2022-11-02_at_16-01-13_sprig.png)](https://sprig.hackclub.com)

À esquerda, temos um editor e, à direita, temos o jogo real. Vamos usar o editor para escrever o código do nosso jogo.

## Criando nossos jogadores

Vamos criar quatro variáveis para representar o **j**ogador, a **c**aixa que ele vai empurrar, o **g**ol da fase e a **p**arede que vai servir de obstáculo.

Em seguida, usamos `setLegend` para criar a arte (sprite) para cada um deles. Posteriormente, você usará essas variáveis ​​para construir mapas.

Vamos ver o código!

```js
const jogador = "j";
```

Podemos então definir a arte que queremos usar para o nosso jogador, assim:

```js
const jogador = "j";
setLegend([jogador, bitmap`...`]);
```

`setLegend` nos permite configurar um sprite para nosso personagem. Podemos clicar em `bitmap` para abrir o editor de pixel e desenhar uma arte para nosso sprite.

![Editor de Bitmap](https://cdn.hackclub.com/01a294f2-a47e-7873-8096-31a32a11937f/197604643-2a59cc85-5a07-446d-95b3-d9be844b62c0.gif)

O bitmap é armazenado como uma string. Para dar uma olhada, clique na pequena seta ao lado do número da linha. Você pode minimizá-lo clicando na área novamente.

Incrível! Agora vamos adicionar alguns obstáculos, caixas e objetivos ao nosso jogo:

```js
const jogador = "j";
const caixa = "c";
const gol = "g";
const parede = "p";
setLegend(
    [
        jogador,
        bitmap`
................
................
................
.......0........
.....00.000.....
....0.....00....
....0.0.0..0....
....0......0....
....0......0....
....00....0.....
......00000.....
......0...0.....
....000...000...
................
................
................`
    ],
    [
        caixa,
        bitmap`
................
................
................
...888888888....
...8...8...8....
...8...8...8....
...8...8...8....
...8...8...8....
...888888888....
...8...8...8....
...8...8...8....
...888888888....
................
................
................
................`
    ],
    [
        gol,
        bitmap`
................
................
................
....444444......
...44....44.....
...4......4.....
...4.......4....
...4.......4....
...4.......4....
...44......4....
....4......4....
....44....44....
.....444444.....
................
................
................`
    ],
    [
        parede,
        bitmap`
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000`
    ]
);
```

Agora vamos criar um nível para movimentar o jogo!

## Criando um nível

Agora, queremos vários níveis, então vamos armazenar nosso nível atual em uma variável e manter todos os nossos níveis em uma lista.

```js
let nivel = 0;
const niveis = [map`.`];
```
No momento, temos apenas um nível, então vamos fazer algo com ele! Clique em `map` para abrir o editor de mapas. **Clique em Run** para carregar a legenda antes de editar o mapa.

![Editor de Mapa](https://cdn.hackclub.com/01a294f2-a5c8-7354-afed-38b8ab8478c2/197605676-4c1e7a9b-3acc-41f5-a958-8e15dc55ba91.gif)

Para definir o mapa para que o jogador possa vê-lo, use `setMap`, outra função fornecida pelo Sprig.

```js
let nivel = 0;
const niveis = [
    map`
      j.p.
      .cpg
      ....
      ....
    `
];
const nivelAtual = niveis[nivel];
setMap(nivelAtual);
```

Observe como o mapa também é representado como uma string - `j` é uma referência ao nosso jogador, que é representado por `j`, e o mesmo vale para os outros caracteres que vemos. `.` representa um espaço em nossa grade onde não há um sprite.

## Adicionando controles

Agora vamos adicionar alguns controles ao nosso player para que possamos começar a jogar.

Sprig tem oito entradas:

1. `w`, `a`, `s` e `d` para cima, esquerda, baixo e direita, respectivamente.
2. `i`, `j`, `k` e `l`.

Você pode fazer algo pressionando um botão assim:

```js
onInput("w", () => {
    getFirst(jogador).y -= 1;
});
```

Estamos usando `getFirst`, outra função fornecida pelo Sprig, para recuperar nosso sprite do jogador.

Substitua o exemplo acima pelos quatro controles a seguir.

```js
onInput("w", () => {
    getFirst(jogador).y -= 1;
});
onInput("s", () => {
    getFirst(jogador).y += 1;
});
onInput("a", () => {
    getFirst(jogador).x -= 1;
});
onInput("d", () => {
    getFirst(jogador).x += 1;
});
```

![onInput demo](https://cdn.hackclub.com/01a294f2-a72d-7003-8cd0-dee91fbbd7ad/197607562-15d0146f-329c-4b90-ac91-584d1290528e.gif)

Agora, ao clicar em "Run", você poderá mover o jogador com `w`, `a`, `s` e `d`! No momento, o jogador pode atravessar pela parede e pela caixa. Vamos consertar isso.

## Adicionando comportamentos

Queremos que nosso jogador empurre caixas e não consiga se mover pelas paredes.

Vamos tornar o jogador, as caixas e as paredes sólidas para que não possam passar umas pelas outras. Para fazer isso, vamos usar `setSolids` do Sprig:

```js
setSolids([jogador, caixa, parede]);
```

Agora esses sprites não vão se sobrepor.

![setSolids demo](https://cdn.hackclub.com/01a294f2-a8a7-7816-b5d8-2a69a4e2654b/197606834-9c3c3e48-84bd-49a3-938e-43eea8ea05ce.gif)

Queremos que o jogador empurre caixas, então vamos usar `setPushables` do Sprig:

```js
setPushables({
    [jogador]: [caixa]
});
```

O argumento passado para `setPushables` significa que todo sprite do tipo `jogador`, ou neste caso, `j`, pode empurrar sprites do tipo `caixa`, ou neste caso, `c`.

Vamos experimentar agora!

![setPushables demo](https://cdn.hackclub.com/01a294f2-aa12-7fc1-9db4-c48d8904fde3/197606970-76f14b26-b3b2-44dd-ac96-a3459613a7b9.gif)

## Condição de vitória

Temos alguns sistemas - super legais! - mas não temos realmente um jogo a menos que haja um objetivo. Vamos adicionar uma condição de vitória. O objetivo será empurrar as caixas para os gols verdes.

Podemos verificar se todos os objetivos verdes são cobertos após cada entrada e, se forem, vamos para o próximo nível. Usaremos a função `tilesWith` do Sprig para ajudar com isso. Podemos passar os tipos de sprite e ele retornará todos os blocos que contêm todos os tipos de sprite que passamos.

```js
afterInput(() => {
    const numeroAtual = tilesWith(gol, caixa).length;
    const objetivo = tilesWith(gol).length;

    if (numeroAtual === objetivo) {
        // aumenta o número do nível atual
        nivel = nivel + 1;

        const nivelAtual = niveis[nivel];

        // certifique-se de que o nível existe e, se for o caso, defina o mapa
        if (nivelAtual !== undefined) setMap(nivelAtual);
    }
});
```
Observe como usamos `afterInput` - essa é outra função do Sprig. Toda função é executada após o usuário pressionar uma tecla determinada.

Substitua a declaração de `niveis` pela lista com as duas fases.

```js
const niveis = [
    map`
j.p.
.cpg
....
....`,
    map`
j.p.
.cpg
....
..cg`
];
```

![Win condition demo](https://cdn.hackclub.com/01a294f2-abf1-7e8d-b405-4ed09a089311/197607684-45683107-fb28-4900-95ff-cd0b1b69c1f5.gif)

Legal!

## Polimento

Vamos adicionar um pouco de polimento ao nosso jogo. Vai ser chato ter que reiniciar o jogo inteiro quando ficarmos presos em um nível, então vamos corrigir isso adicionando a capacidade de reiniciar os níveis:

```js
onInput("j", () => {
    const nivelAtual = niveis[nivel];
    if (nivelAtual !== undefined) setMap(nivelAtual);
});
```
Quando nosso jogo terminar, vamos deixar o jogador saber que ele ganhou usando `addText` do Sprig. Vamos editar a função que escrevemos antes para alterar o nível:

```js
afterInput(() => {
    const numeroAtual = tilesWith(gol, caixa).length;
    const objetivo = tilesWith(gol).length;

    if (numeroAtual === objetivo) {
        // aumenta o número do nível atual
        nivel = nivel + 1;

        const nivelAtual = niveis[nivel];

        // certifique-se de que o nível existe e, se for o caso, defina o mapa
        if (nivelAtual !== undefined) {
            setMap(nivelAtual);
        } else {
            addText("voce ganhou!", { y: 4, color: color`3` });
        }
    }
});
```

## Hackeando

Faça o seu próprio jogo! Você pode tentar:

- Desenhar sua própria arte de personagem
- Adicionando mais níveis ao jogo 
- Mudando a mecânica do jogo
     - E se você pudesse empurrar paredes?
     - E se você pudesse mover dois blocos para a esquerda e para a direita em vez de um?
     - E se houvesse raios laser que destruíssem o jogador?
     - etc

Para se inspirar, confira alguns dos jogos legais que outros Hack Clubbers fizeram!

-   [Sokoban](https://sprig.hackclub.com/gallery/sokoban)
-   [Penguin Slide](https://sprig.hackclub.com/gallery/penguin_slide)
-   [Nomis](https://sprig.hackclub.com/gallery/nomis)

Quando terminar, salve uma cópia do código em um arquivo `.js`. Convide um colega para testar as fases e conte o que mudou depois do teste.

## Tudo Junto

Vamos ver o código final:

```js
const jogador = "j";
const caixa = "c";
const gol = "g";
const parede = "p";
setLegend(
    [
        jogador,
        bitmap`
................
................
................
.......0........
.....00.000.....
....0.....00....
....0.0.0..0....
....0......0....
....0......0....
....00....0.....
......00000.....
......0...0.....
....000...000...
................
................
................`
    ],
    [
        caixa,
        bitmap`
................
................
................
...888888888....
...8...8...8....
...8...8...8....
...8...8...8....
...8...8...8....
...888888888....
...8...8...8....
...8...8...8....
...888888888....
................
................
................
................`
    ],
    [
        gol,
        bitmap`
................
................
................
....444444......
...44....44.....
...4......4.....
...4.......4....
...4.......4....
...4.......4....
...44......4....
....4......4....
....44....44....
.....444444.....
................
................
................`
    ],
    [
        parede,
        bitmap`
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000
0000000000000000`
    ]
);

let nivel = 0;
const niveis = [
    map`
j.p.
.cpg
....
....`,
    map`
j.p.
.cpg
....
..cg`
];

const nivelAtual = niveis[nivel];
setMap(nivelAtual);

onInput("w", () => {
    getFirst(jogador).y -= 1;
});
onInput("s", () => {
    getFirst(jogador).y += 1;
});
onInput("a", () => {
    getFirst(jogador).x -= 1;
});
onInput("d", () => {
    getFirst(jogador).x += 1;
});
onInput("j", () => {
    const nivelAtual = niveis[nivel];
    if (nivelAtual !== undefined) setMap(nivelAtual);
});

setSolids([jogador, caixa, parede]);

setPushables({
    [jogador]: [caixa]
});

afterInput(() => {
    const numeroAtual = tilesWith(gol, caixa).length;
    const objetivo = tilesWith(gol).length;

    if (numeroAtual === objetivo) {
        // aumenta o número do nível atual
        nivel = nivel + 1;

        const nivelAtual = niveis[nivel];

        // certifique-se de que o nível existe e, se for o caso, defina o mapa
        if (nivelAtual !== undefined) {
            setMap(nivelAtual);
        } else {
            addText("voce ganhou!", { y: 4, color: color`3` });
        }
    }
});

```
