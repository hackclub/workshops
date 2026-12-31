---
title: "Cronômetro"
description: "Construa um cronômetro simples com HTML, CSS & JavaScript"
lang: "pt-BR"
source: "https://workshops.hackclub.com/stopwatch/pt-br/"
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
  - { name: "gabriellimma", github: "gabriellimma" }
---

Aposto que você já usou um cronômetro muitas vezes, seja para corridas ou apenas para se divertir! Você já se perguntou como seria legal se construíssemos nosso próprio cronômetro? Bem, hoje, vamos construir juntos um cronômetro simples e bonito!

![O cronômetro pronto](https://cdn.hackclub.com/01a2b5ca-087c-7f12-bb47-8115dac98789/project.png)

## Parte 1:  Pré-requisitos

Você deve ter um conhecimento básico de:

- HTML
- CSS
- JavaScript

## Parte 2: Configuração

### Configurando seu ambiente de código

Você precisa de três arquivos: `index.html`, `style.css` e `script.js`. [Prepare uma página web](/docs/place-to-code/#a-web-page) (em inglês), no navegador ou no seu próprio computador, para ter os três.

## Parte 3: Construindo o projeto

### 1) Código inicial

No `<body>` de `index.html`, adicione `<div class="container"></div>` antes de `<script src="script.js"></script>`. Vamos colocar o cronômetro dentro dessa div.

Em `style.css`, adicione os estilos abaixo. Depois, experimente trocar as cores!

```css
body { margin: 0; font-family: sans-serif; text-align: center; }
.container { padding: 2rem 0; }
.tempo { font: 3rem monospace; }
button { padding: 0.75rem; border: 0; color: white; cursor: pointer; }
.iniciar { background: #13734b; }
.parar { background: #bd2348; }
.resetar { background: #37537a; }
```

### 2) HTML

Precisamos adicionar mais algumas linhas HTML para construir nosso cronômetro. Escreveremos todo nosso código HTML dentro da div `container`. Defina uma tag `<div>` com uma classe `principal` abaixo da tag `<h1>`.

```html
<h1>CRONÔMETRO</h1>
<div class="principal"></div>
```

Dentro da div `principal`, adicionaremos uma tag `<p>` com uma classe de `tempo` e tags separadas `<span>` para minutos, segundos e centésimos de segundo, respectivamente. Confuso?  Dá uma olhada no código abaixo:

```html
<p class="tempo">
  <span class="minutos">00</span>:<span class="segundos">00</span>:<span class="centesimos">00</span>
</p>
```

Se você abrir a página, verá que construímos um layout básico do nosso cronômetro!

![Layout Básico](https://cdn.hackclub.com/01a2b5ca-05b8-7a05-a589-d89a551e0d49/1image.png)

Agora, acrescentaremos alguns botões para o funcionamento de nosso cronômetro. Crie uma tag `<div>` abaixo da nossa tag `<p>` e adicione 3 botões dentro dela com o texto e a classe de `iniciar`, `parar` e `resetar` respectivamente.

```html
<div>
  <button class="iniciar">INICIAR</button>
  <button class="parar">PARAR</button>
  <button class="resetar">RESETAR</button>
</div>
```


Este é nosso código até agora:

```html
<body>
  <div class="container">
    <h1>CRONÔMETRO</h1>
    <div class="principal">
      <p class="tempo">
        <span class="minutos">00</span>:<span class="segundos">00</span>:<span class="centesimos">00</span>
      </p>
      <div>
        <button class="iniciar">INICIAR</button>
        <button class="parar">PARAR</button>
        <button class="resetar">RESETAR</button>
      </div>
    </div>
  </div>
  <script src="script.js"></script>
</body>
```


E isto é o que você verá quando atualizar a página.

![Saída esperada após escrever todo o código html](https://cdn.hackclub.com/01a2b5ca-0670-754c-8671-3bdd52df6491/2image.png)

Aqui está uma curiosidade engraçada: Você acabou de terminar de escrever o HTML!

Já temos um mostrador e três botões. Vamos fazer o tempo correr!

## 3) JavaScript

Navegue até seu arquivo `script.js` e vamos começar a escrever JavaScript!

Primeiro vamos ligar os centésimos, segundos e minutos em nosso HTML com algumas variáveis.

```js
const cent = document.querySelector('.centesimos')
const seg = document.querySelector('.segundos')
const min = document.querySelector('.minutos')
```

Explicação: Definimos 3 variáveis `cent`, `seg` e `min` utilizando `const` e definimos seu valor para o primeiro elemento que corresponde a uma classe(s) CSS especificada(s) no documento. Em nosso caso, esses seletores de CSS são `.centesimos` , `.segundos` , `.minutos` respectivamente.

Agora, se você está se perguntando o que é um `const` e o que é um `querySelector()`, deixe-me esclarecer todas as suas dúvidas!

Principalmente, existem 3 maneiras de definir uma variável em JavaScript.

1. `var`
2. `let`.
3. `const`.

Vamos ignorar o `var` por enquanto, pois não vamos utilizá-lo. Se definirmos uma variável utilizando `let`, então poderemos alterar seu valor a qualquer momento no código. Entretanto, o valor de uma `const` ("constante") sempre permanece constante e não pode ser alterado - se você tentar alterá-la, o JavaScript mostrará um erro no console.

**O que é querySelector()?** O método `querySelector()` retorna o primeiro elemento que corresponde a uma classe(s) CSS especificada(s) no documento.

Saiba mais sobre [query selector](https://developer.mozilla.org/pt-BR/docs/Web/API/Document/querySelector).  
Saiba mais sobre os [tipos de variáveis (inglês)](https://www.freecodecamp.org/news/var-let-and-const-whats-the-difference/).

Vamos guardar o instante em que o cronômetro começou, o tempo acumulado antes da última pausa e o identificador do intervalo que atualiza a tela. Enquanto o cronômetro estiver parado, `inicio` vale `null`.

```js
let inicio = null
let acumulado = 0
let intervalo
```

### Como mostrar o tempo

Um segundo tem 1.000 milissegundos. O último campo mostra centésimos de segundo, então dividimos o tempo em milissegundos por 10 e descartamos a parte decimal com `Math.floor`.

```js
function mostrar(ms) {
  const total = Math.floor(ms / 10)
  cent.textContent = String(total % 100).padStart(2, '0')
  seg.textContent = String(Math.floor(total / 100) % 60).padStart(2, '0')
  min.textContent = String(Math.floor(total / 6000)).padStart(2, '0')
}
```

O operador `%` dá o resto da divisão. Os centésimos vão de 00 a 99 e os segundos, de 00 a 59. Cada minuto tem 6.000 centésimos. O `padStart` completa os números de um dígito com um zero à esquerda.

Faça um teste. Adicione `mostrar(59990)` ao fim do arquivo e atualize a página. Apareceu `00:59:99`? Agora troque o valor por `60000`. O resultado deve ser `01:00:00`. Apague a chamada de teste antes de continuar.

### Iniciar, pausar e zerar

`performance.now()` nos dá uma medida de tempo em milissegundos. Para descobrir quanto tempo passou, subtraímos a leitura inicial da leitura atual.

```js
function iniciar() {
  if (inicio !== null) return
  inicio = performance.now()
  intervalo = setInterval(() => {
    mostrar(acumulado + performance.now() - inicio)
  }, 10)
}
```

O segundo argumento de `setInterval` é um intervalo em **milissegundos**. Pedimos uma atualização a cada 10 ms. Mesmo se o navegador atrasar uma chamada, calculamos o tempo pelo relógio. A primeira linha impede que dois cliques em INICIAR criem dois intervalos.

Ao parar, somamos o tempo da última rodada ao acumulado e cancelamos as atualizações. Para zerar, paramos o cronômetro e limpamos o acumulado.

```js
function parar() {
  if (inicio === null) return
  acumulado += performance.now() - inicio
  inicio = null
  clearInterval(intervalo)
  mostrar(acumulado)
}

function resetar() {
  parar()
  acumulado = 0
  mostrar(0)
}
```

Por último, vamos ligar cada botão à sua função em `script.js`.

```js
document.querySelector('.iniciar').addEventListener('click', iniciar)
document.querySelector('.parar').addEventListener('click', parar)
document.querySelector('.resetar').addEventListener('click', resetar)
```

Aqui está o código final do JavaScript:

```js
const cent = document.querySelector('.centesimos')
const seg = document.querySelector('.segundos')
const min = document.querySelector('.minutos')

let inicio = null
let acumulado = 0
let intervalo

function mostrar(ms) {
  const total = Math.floor(ms / 10)
  cent.textContent = String(total % 100).padStart(2, '0')
  seg.textContent = String(Math.floor(total / 100) % 60).padStart(2, '0')
  min.textContent = String(Math.floor(total / 6000)).padStart(2, '0')
}

function iniciar() {
  if (inicio !== null) return
  inicio = performance.now()
  intervalo = setInterval(() => {
    mostrar(acumulado + performance.now() - inicio)
  }, 10)
}

function parar() {
  if (inicio === null) return
  acumulado += performance.now() - inicio
  inicio = null
  clearInterval(intervalo)
  mostrar(acumulado)
}

function resetar() {
  parar()
  acumulado = 0
  mostrar(0)
}

document.querySelector('.iniciar').addEventListener('click', iniciar)
document.querySelector('.parar').addEventListener('click', parar)
document.querySelector('.resetar').addEventListener('click', resetar)
```

Clique em INICIAR duas vezes. O tempo deve correr normalmente. Clique em PARAR, espere alguns segundos e clique em INICIAR de novo. O tempo deve continuar de onde parou. Por último, clique em RESETAR e confira se voltou para `00:00:00`.

![GIF do projeto finalizado](https://cdn.hackclub.com/01a2b5ca-07d9-7597-9e63-1e3e755522ce/1final.gif)

## Parte 4: Final

Aqui estão algumas coisas que você pode fazer:

1. Tente acrescentar horas em nosso cronômetro.
2. Tente mudar o botão INICIAR para exibir RESUMIR/VOLTAR sempre que alguém clicar em PARAR.
3. Mostre os milissegundos com três dígitos. Experimente usar `Math.floor(ms) % 1000`.
4. Tente adicionar voltas em nosso cronômetro que serão exibidas quando alguém clicar em PARAR.

Agora que você terminou de construir este maravilhoso projeto, compartilhe sua bela criação com outras pessoas! Lembre-se, é só mandar a URL do seu projeto!
