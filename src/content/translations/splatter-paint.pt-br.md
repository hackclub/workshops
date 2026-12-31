---
title: "Respingos de Tinta"
description: "Pintura colorida e vibrante em seu navegador com Paper.js"
lang: "pt-BR"
source: "https://workshops.hackclub.com/splatter_paint/pt-br/"
authors:
  - { name: "MatthewStanciu", github: "MatthewStanciu" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

**Aviso: o workshop envolve cores vibrantes e não é recomendado para quem tem um histórico de epilepsia**

Um dos mitos mais comuns sobre programação entre as pessoas que estão aprendendo a programar pela primeira vez é que a programação consiste principalmente em sentar-se em uma sala escura o dia todo escrevendo ~~Algoritmos~~ em uma janela de terminal preta com texto verde, resolvendo complexas equações matemáticas, e geralmente sendo um gênio. Você vai esmagar este mito nesta oficina fazendo uma pintura louca e colorida em seu navegador, em apenas 20 minutos.

![Padrões coloridos de pontos e linhas em uma tela](https://cdn.hackclub.com/01a28ff1-5243-764b-9668-cd79d0fd5dd3/1final-demo.png)

## Para começar

Siga as instruções para [preparar uma página web](/docs/place-to-code/#a-web-page) e use o modelo com `index.html`, `style.css` e `script.js`. No computador, abra a página com o **Live Server**. Se abrir `index.html` com um clique duplo, o navegador pode impedir o carregamento de `script.js` pela Paper.js.

Vamos utilizar uma biblioteca chamada [Paper.js](https://paperjs.org), que facilita a criação de imagens diferentes em um [canvas HTML](https://www.w3schools.com/html/html5_canvas.asp).

Para importar uma biblioteca JavaScript em HTML, utilizamos a tag `<script>` e incluímos um link para a biblioteca que queremos importar. Para a Paper.js, isto se parece com:

```html
<script src="https://unpkg.com/paper@0.11.5/dist/paper-full.min.js"></script>
```

Adicione uma tag de script que importe a Paper.js em algum lugar no `<head>`. Em seguida, diretamente abaixo dela, adicione o seguinte:

```html
<script
  type="text/paperscript"
  canvas="respingos"
  src="script.js"
></script>
```
Vamos rever o que cada atributo desta tag faz:

1. `type="text/paperscript"` diz à Paper.js que o código no script é código de Paper.js.
2. `canvas="respingos"` refere-se à identificação do canvas HTML na qual a Paper.js irá operar (ainda não criamos esse canvas, mas o faremos em um segundo).
3. `src="script.js"` significa que o conteúdo deste script está localizado em seu arquivo `script.js`.

No `<body>`, substitua a tag que carrega `script.js` pelo canvas. Assim, só a Paper.js executa o arquivo. Confira se o `id` do canvas é igual ao atributo `canvas` do script e se a página continua ligada a `style.css`.

```html title="index.html"
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Respingos de tinta</title>
    <link rel="stylesheet" href="style.css" />
    <script src="https://unpkg.com/paper@0.11.5/dist/paper-full.min.js"></script>
    <script
      type="text/paperscript"
      canvas="respingos"
      src="script.js"
    ></script>
  </head>
  <body>
    <canvas id="respingos"></canvas>
  </body>
</html>
```

## Desenhando alguns círculos

Agora que importamos com sucesso a Paper.js e criamos um canvas para trabalhar, é hora de escrever o código JavaScript que criará nossos respingos de tinta.

Vamos escrever uma função que desenha um círculo na posição do cursor sempre que o mouse for movido.

Navegue até seu arquivo `script.js` e crie uma função chamada `onMouseMove`:

```js
function onMouseMove(event) {}
```

A Paper.js chama `onMouseMove` quando você move o mouse sobre o canvas. O parâmetro `event` é um [ToolEvent](https://paperjs.org/reference/toolevent/). A propriedade `middlePoint` indica o ponto médio entre a posição anterior e a atual do cursor.

Está na hora de desenhar nosso círculo! Dentro da função que você acabou de criar, adicione este trecho de código, que criará um círculo no cursor do mouse com um raio de 10px:

```js
var caminho = new Path.Circle({
  center: event.middlePoint,
  radius: 10
})
```
Se você rodar seu projeto agora e mover seu mouse, você verá... nada. Você está, de fato, desenhando círculos, mas os círculos são atualmente transparentes. Portanto, vamos dar-lhes um pouco de cor. Após o trecho de código anterior, ainda na função `onMouseMove`, acrescente:

```js
caminho.fillColor = {
  hue: 0,
  saturation: 1,
  brightness: 1
}
```

Neste momento, seu arquivo `script.js` deve ser parecido com este:
```js
function onMouseMove(event) {
  var caminho = new Path.Circle({
    center: event.middlePoint,
    radius: 10
  })
  caminho.fillColor = {
    hue: 0,
    saturation: 1,
    brightness: 1
  }
}
```
A Paper.js aceita vários formatos de cor. Aqui usamos HSB. O tom é medido em graus num círculo de cores. Tanto 0° quanto 360° representam o vermelho.

![Roda de cores em que cada cor tem um valor em graus](https://cdn.hackclub.com/01a28ff1-54f4-74a1-9baf-1ef6fff59783/0hsb-color-wheel.png)

(Se você estiver interessado em saber mais sobre o sistema de cores HSB, confira [esta fantástica explicação](https://learnui.design/blog/the-hsb-color-system-practicioners-primer.html))

Com isto em mente, tente executar seu projeto agora. Porque você definiu a `hue` para 0, agora você está desenhando círculos vermelhos! Mas seus círculos só aparecem no canto superior esquerdo da tela. Isso porque a largura e a altura de sua tela estão atualmente definidas para os padrões do navegador (300px por 150px).

Vamos fazer com que seu canvas preencha toda a tela. Em seu arquivo `style.css`, adicione o seguinte:

```css
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```
Execute seu projeto novamente. 

Quase lá. O CSS que você acabou de escrever ajustou a largura e a altura da tela para 100% do elemento pai. Em seu arquivo `index.html`, `<body>` é o elemento pai do `<canvas>` porque você criou essa tela entre as tags `<body>`.

O `<body>` é atualmente tão grande quanto seu próprio elemento pai, `<html>`, que não preenche totalmente a tela. Com isto em mente, adicione o seguinte ao seu arquivo CSS:

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}
```
Isto ajusta a largura e a altura do body para a largura e altura de sua tela, e remove qualquer espaço extra entre a borda de sua tela e do body.

Apenas para recapitular: o seu arquivo CSS deve agora parecer com isso:

```css
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
```
Se você executar seu projeto novamente, você notará que seus círculos vermelhos estão agora preenchendo toda a tela. Woohoo!

![Padrão aleatório formado por círculos vermelhos](https://cdn.hackclub.com/01a28ff1-5720-794f-a70b-c9bf618a75d6/6red-circles.jpg)

## Fazendo respingos

Estamos chegando a algum lugar, mas isso ainda não está parecendo respingos.

![Tinta colorida respingada em uma tela](https://cdn.hackclub.com/01a28ff1-5981-758e-8f6f-a7b75385662b/5real-splatter-paint.jpg)

Parte do que torna a pintura tão divertida de criar e olhar é a aleatoriedade caótica de tudo na tela. Portanto, se você quiser que seu site seja o mais próximo possível de tinta respingada, a melhor maneira de fazer isso é introduzir alguma aleatoriedade.

Mude o radius (raio) dos seus círculos de `10` para `Math.round(Math.random() * 25) + 5`. Isto torna o raio um número aleatório entre 5 e 30. Em seguida, execute o projeto novamente.

![Círculos grandes de tamanhos variados em uma tela](https://cdn.hackclub.com/01a28ff1-5c3b-776c-9337-7cebe365896a/4random-radius.jpg)

Nada mal, mas é como se estivessem amassados juntos, não é mesmo? Talvez possamos tornar cada círculo único, deixando cada círculo com uma cor diferente do último. Tente mudar a tonalidade de `0` para `event.count * 3`. Execute o projeto e veja o que acontece.

![Círculos de vários tamanhos em cores de arco-íris](https://cdn.hackclub.com/01a28ff1-5e85-704d-9fa2-96d6cb3d8c55/3rainbow-colors.jpg)

A cada chamada de `onMouseMove`, `event.count` aumenta em um. Ao multiplicá-lo por 3, o tom avança 3° de cada vez. Confira o `script.js` completo.

```js
function onMouseMove(event) {
  var caminho = new Path.Circle({
    center: event.middlePoint,
    radius: Math.round(Math.random() * 25) + 5
  })
  caminho.fillColor = {
    hue: event.count * 3,
    saturation: 1,
    brightness: 1
  }
}
```

Parabéns - agora você pode espalhar círculos coloridos por toda a sua tela! Se você ainda não o fez, abra seu projeto em uma nova aba, entregue-se a uma tela maior e divirta-se.

## Hackeando

Sua viagem está longe de ter terminado. Há infinitas direções nas quais você pode levar este projeto. Aqui estão algumas sugestões.

1. Se você quiser aumentar a distância entre cada círculo, você pode adicionar `tool.fixedDistance = ALGUM_NUMERO` ao topo de seu arquivo `script.js`. Isto irá disparar o evento depois que seu cursor mover a cada `ALGUM_NUMERO`px ao invés de cada vez que seu mouse se mover. Você pode configurá-lo para um número fixo, ou pode torná-lo aleatório!
2. Se você achar o arco-íris muito previsível, você pode definir a tonalidade para um número aleatório entre 0 e 360 (lembre-se, isto cobre todas as cores do sistema HSB).
3. Quem disse que sua tela tem que ser branca? Tente definir a cor de fundo de seu website para algo personalizado - sua cor favorita, uma imagem, ou mesmo um [gradiente](https://developer.mozilla.org/en-US/docs/Web/CSS/linear-gradient) e/ou mude-o toda vez que um novo círculo for criado.
4. Quem disse que você tem que desenhar círculos? Tente desenhar uma mistura aleatória de círculos, ovais de comprimentos e larguras aleatórias, e outras formas.
5. Aleatoriedade é diversão, mas aleatoriedade controlada é ainda mais divertida. Dê uma olhada nos [documentos de eventos de mouse da Paper.js](https://paperjs.org/reference/toolevent/). Como você pode utilizar as propriedades do ToolEvent para brincar com o raio? (eis o que eu descobri: tente definir o raio para `event.delta.length` e veja o que acontece)
6. Se você quiser ferir seus olhos e ouvidos, tente usar a biblioteca [Tone.js](https://tonejs.github.io) para reproduzir um som de sintetizador de uma freqüência aleatória sempre que um novo círculo for criado.

Agora que você terminou de construir este maravilhoso projeto, compartilhe sua bela criação com outras pessoas! Lembre-se, é só mandar a URL do seu projeto!
