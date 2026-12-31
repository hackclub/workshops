---
title: "Barra de navegação responsiva"
description: "Construa uma barra de navegação que responde ao tamanho do navegador"
lang: "pt-BR"
source: "https://workshops.hackclub.com/responsive_navbar/pt-br/"
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
  - { name: "Ifritosss", github: "Ifritosss" }
---

Você provavelmente deve ter construído barras de navegação para os seus websites. É uma tarefa desafiante para muitos de nós fazer uma barra de navegação boa e responsiva. Bem, hoje estaremos construindo uma barra de navegação com alta capacidade de resposta! Não só é fácil de construir, como também é muito divertido e bonito!

Mas antes, vamos dar uma olhada em várias barras de navegação na Internet:

Barra de navegação responsiva:

![Barra de navegação](https://cdn.hackclub.com/01a2b5c9-f97b-7fdb-8d45-ad17da78a872/Imagem1.gif)

Barra simples:

![Barra de navegação simples](https://cdn.hackclub.com/01a2b5c9-fa86-79df-98c5-597065f1ad00/Imagem2.gif)

Ou talvez essa?

![Barra de navegação não responsiva](https://cdn.hackclub.com/01a2b5c9-fb7d-726a-91c7-f329966c1e91/Imagem3.gif)

E é essa que construíremos hoje!

Vamos dar uma olhada abaixo?

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5c9-fc5b-7c45-abac-d0236e7942e1/Imagem4.gif)


## Parte 1: **Pré-requisitos**

Você deve ter um conhecimento iniciante em:

**HTML**

**CSS**

**JavaScript**

## Parte 2: **Configuração**

### **Configurando seu ambiente de código**

Você precisa de três arquivos: `index.html`, `style.css` e `script.js`. [Prepare uma página web](/docs/place-to-code/#a-web-page) (em inglês), no navegador ou no seu próprio computador, para ter os três.

## Parte 3: **Construindo o projeto**

### 1) HTML

Confira se o `<head>` de `index.html` contém estas duas linhas. A primeira faz a página usar a largura real da tela no celular e a segunda carrega o CSS.

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
<link rel="stylesheet" href="style.css" />
```

Substitua o `<body>` pelo exemplo a seguir. Deixe `script.js` no fim para que o navegador encontre todos os elementos quando executar o código.

Primeiro, vamos construir uma estrutura simples da barra de navegação:

```html
<body>
  <nav class="navbar">
    <ul class="elementos">
      <li class="nav-el">PRINCIPAL</li>
      <li class="nav-el">SOBRE</li>
      <li class="nav-el">CONTATO</li>
      <li class="nav-el">PROJETOS</li>
    </ul>
  </nav>
  <script src="script.js"></script>
</body>
```

Dentro de `<nav>`, criamos uma lista não ordenada (`<ul>`). Cada `<li>` é um item do menu. Depois você pode incluir links nesses itens.

Usaremos as classes `navbar`, `elementos` e `nav-el` para identificar a barra, a lista e cada item.

Agora, vamos também criar um botão que só será visível para telas menores e fará com que a barra de navegação apareça de lado. Ele virá abaixo da lista não ordenada dentro do elemento ``<nav>``.

```html
<div class="botao">
  <button type="button" class="linhas" aria-label="Menu" aria-expanded="false">
    <span class="span"></span>
    <span class="span"></span>
    <span class="span"></span>
  </button>
</div>
```

Cada `<span>` vai formar um traço do ícone. Usar um `<button>` permite abrir o menu também pelo teclado. O atributo `aria-expanded` indica se ele está aberto.

Se você executar o código agora, você verá uma lista não ordenada na visualização semelhante a esta:

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5c9-fd9d-7e85-9c7f-ca86803b5d40/Imagem6.png)

Os traços ainda estão vazios. Vamos definir o tamanho e a cor deles no CSS.

Sem mais delongas, vamos passar para o CSS!

### 2) CSS

Navegue até o arquivo style.css e vamos começar removendo a `margin` (margem) padrão e o `padding` (preenchimento) padrão de todos os elementos. Para fazer isso, vamos simplesmente escrever:

```css
* {
  margin: 0;
  padding: 0;
}
```

Em seguida, estilizaremos o ``<ul>`` para que se pareça mais com uma barra de navegação e não com uma lista.

A tag ``<ul>`` recebeu uma classe de elementos. Portanto, daremos estilo à classe de elementos.

```css
.elementos {
  display: flex;
  justify-content: space-evenly;
  list-style: none;
  padding-top: 10px;
  padding-bottom: 10px;
  color: whitesmoke;
  font-weight: 500;
  font-size: 20px;
  font-family: 'Verdana';
  background-color: #89a0ce;
  transition: 0.5s cubic-bezier(0.075, 0.82, 0.165, 1);
}
```

Opa. Muito CSS de uma só vez, certo? Não se preocupe, eu lhe explicarei tudo linha por linha.

**Explicação:** Exibimos os elementos com a propriedade `display` definida para `flex` de modo que possamos alinhá-los horizontalmente. Em seguida, damos uma propriedade de `justify-content` definida para `space-evenly` para que o conteúdo dentro dos elementos seja espaçado adequadamente.

Uma explicação elaborada do justify-content e suas diversas propriedades:

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5c9-ff02-7b02-9961-f404b0ec4c38/Imagem8.png)

Créditos da imagem: [css-tricks](https://www.css-tricks.com)

A seguir, temos o `list-style: none;`, que removerá os pontos marcados por padrão para listas não-ordenadas. Em seguida, damos ao elemento um espaço extra em cima e em baixo usando `padding-top: 10px;` e `padding-bottom: 10px;`

Em seguida, são definidas as propriedades de cor, peso da fonte, tamanho e família da fonte que afetarão o texto dentro do elemento. `background-color: #89a0ce;` é praticamente auto-explicativa. Em seguida, damos-lhe algumas propriedades de transição de 0,5 segundos como duração da transição e o efeito de transição como `cubic-bezier`.

Aprenda mais sobre a [cubic-bezier (em inglês)](https://www.geeksforgeeks.org/css-cubic-bezier-function/).

Em seguida, adicionaremos algumas propriedades CSS ao `botão`, `linhas` e `span` respectivamente.

```css
.linhas {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.span {
  display: block;
  width: 30px;
  height: 4px;
  background-color: black;
  margin-bottom: 5px;
  border-radius: 2px;
  transition: 0.5s cubic-bezier(0.23, 1, 0.320, 1);
}
```

**Explicação:** O elemento `linhas` tem uma propriedade de cursor definida como `pointer` (ponteiro), assim, sempre que você passar o mouse sobre esse elemento, seu cursor mudará para ponteiro. A seguir, as linhas do botão `(span)` têm uma largura de 30px e uma altura de 4px. Ele também tem uma cor de fundo preta, depois tem uma margem de fundo de 5px e um `border-radius` (raio da borda) de 2px para obter aquele acabamento suave. Também, como acima, temos uma propriedade de transição de 0,5 segundos de duração e cubic-bezier como o tipo de efeito aplicado a ele.

Vamos atualizar a página para testar!

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5c9-ffba-72c0-891d-c304f5c63acc/preview.png)

Aqui, você pode ver a lista na forma de barra de navegação e também pode ver o botão. Note que quando você passar sobre ele, seu cursor mudará para ponteiro.

Além disso, não queremos que o botão seja exibido agora, portanto, vamos fazer com que ele seja display: none;

```css
.botao {
  display: none;
}
```

O código CSS está assim até agora:

```css
* {
  margin: 0;
  padding: 0;
}

.elementos {
  display: flex;
  justify-content: space-evenly;
  list-style: none;
  padding-top: 10px;
  padding-bottom: 10px;
  color: whitesmoke;
  font-weight: 500;
  font-size: 20px;
  font-family: 'Verdana';
  background-color: #89a0ce;
  transition: 0.5s cubic-bezier(0.075, 0.82, 0.165, 1);
}

.linhas {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.span {
  display: block;
  width: 30px;
  height: 4px;
  background-color: black;
  margin-bottom: 5px;
  border-radius: 2px;
  transition: 0.5s cubic-bezier(0.23, 1, 0.320, 1);
}

.botao {
  display: none;
}
```
Uma media query aplica regras de CSS quando uma condição é atendida. Vamos mudar a disposição do menu quando a janela tiver até 450 px de largura.

Portanto, podemos escrever a Media Query de tal forma:

```css
@media (max-width: 450px) {

}
```

Aprenda mais sobre [media-queries aqui](https://developer.mozilla.org/pt-BR/docs/Web/Guide/CSS/CSS_Media_queries).

As regras dentro de `@media (max-width: 450px)` só valem quando a largura da janela é de até 450 px.

Aqui, faremos nossa barra de navegação vertical em vez de horizontal e a empurraremos para fora da tela.

```css
@media (max-width: 450px) {
  .elementos {
    flex-direction: column;
    align-items: center;
    position: absolute;
    margin: 0;
    padding: 20px;
    width: 35%;
    height: 100%;
    transform: translateX(-100%);
  }
}
```

**Explicação:** Quando a resolução da tela se torna inferior a 450px, estes estilos serão aplicados. Assim, definimos a ``flex-direction`` da barra de navegação para `column` (coluna), alinhamos os itens ao centro e definimos a posição para ``absolute`` (absolute) para que possa flutuar na tela do navegador sem perturbar outros elementos da página.

Todas as margens são removidas e um ``padding`` (padding) de 20px é aplicado. A largura é ajustada para 35%, de modo que a largura da tela será de 35%. A altura é de 100%, de modo que a barra de navegação é espalhada verticalmente por toda a página.

É aplicada uma propriedade de `transform` (transformação) que especifica a posição x do elemento na tela. O elemento está -100% na direção x (que é fora da tela).

Agora, se você atualizar a página e a largura da janela de visualização for superior a 450px, você verá tudo normal. Já se você tentar encolher a janela de visualização, você verá a barra de navegação sair da tela na vertical.

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5ca-0042-70f6-ab43-cd4e71a6a809/Imagem10.gif)

A seguir, também tornaremos o botão visível pois ele está configurado com ``display:none;``

```css
@media (max-width: 450px) {
  /* Mantenha aqui a regra de .elementos que acabamos de criar. */

  .botao {
    display: flex;
    position: relative;
    z-index: 1;
    flex-direction: column;
    align-items: flex-start;
    margin-left: 20px;
    padding-top: 20px;
  }
}
```

Explicação: Quando a resolução da tela fica menor que 450px, ajustamos o display do botão para ``flex``, definimos a `flex-direction` dele para `column` (coluna) e também alinhamos ele para ``flex-start`` para que fique no canto superior esquerdo da página.

Isso é tudo que vamos utilizar das `Media Queries`, agora vamos testar. Veremos que o botão aparece no canto e a barra de navegação é deslocada para fora da tela.

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5ca-011e-7df6-a0f8-4b401ade286d/Imagem11.gif)

Fora da media query, crie a classe `barra-lateral`. Daqui a pouco o JavaScript vai adicioná-la e removê-la da lista.

```css
.barra-lateral {
  transform: translateX(0px);
}
```

E mais estilos.

```css
.linha-0 {
  transform: rotate(45deg) translate(4.5px, 12px);
}

.linha-1 {
  transform: scale(0);
}

.linha-2 {
  transform: rotate(-45deg) translateY(-7.5px);
}
```

**Explicação:** Lembra que colocamos nossa barra de navegação fora da tela? Sim, então para trazê-la de volta à tela, definimos a classe `barra-lateral` que transformará sua posição x de -100% para 0. Posteriormente, alternaremos esta classe para nossa barra de navegação usando JavaScript.

Além disso, as próximas três classes são definidas com o objetivo de trazer uma animação ao botão quando ele for clicado. Giraremos a primeira e a terceira linha do botão para que ele pareça um botão de fechamento (X). A linha do meio ficará escondida à medida que a reduzimos para 0. Isto também será alternado usando o JavaScript.

### 3) JavaScript

Abra `script.js` e guarde a lista, o botão e os três traços do ícone em variáveis.

```js
const nav = document.querySelector(".elementos");
const botao = document.querySelector(".linhas");
const linhas = document.querySelectorAll(".span");
```

**Explicação:** A primeira variável nav contém a barra de navegação completa. A segunda variável contém o botão completo.

Note que usamos ``querySelector()`` para as duas primeiras variáveis, mas ``querySelectorAll()`` para a última.

Agora antes de tudo, o que é mesmo uma ``querySelector()``?
A ``querySelector()`` retorna o primeiro elemento dentro do documento que corresponde ao(s) seletor(es) especificado(s).

Assim, a ``querySelectorAll()`` retorna todos os elementos que combinam com o seletor especificado. Da mesma forma, na 3ª linha, todos os elementos com a classe de span são selecionados e são armazenados em uma ``NodeList``.

Uma [NodeList](https://developer.mozilla.org/pt-BR/docs/Web/API/NodeList) é uma coleção de nós. Podemos acessar cada elemento pelo índice, assim como em um array.

Então isso significa que todas as 3 linhas de botão estão agora armazenadas na variável ``linhas``.

Em seguida, criaremos uma função ``alternar()`` para alternarmos os estilos e animações (que são armazenados nas classes extras que fizemos).

```js
function alternar() {
  const aberta = nav.classList.toggle("barra-lateral");
  botao.setAttribute("aria-expanded", String(aberta));
  linhas[0].classList.toggle("linha-0");
  linhas[1].classList.toggle("linha-1");
  linhas[2].classList.toggle("linha-2");
}
```

**Explicação:** A barra de navegação terá uma classe de barra lateral quando a função for chamada pela primeira vez e essa classe será removida quando a função for chamada na próxima vez.

Além disso, como a variável de linhas é uma ``NodeList``, podemos acessar cada elemento da mesma usando seu índice. Assim, a primeira linha de botão é alternada com a classe de ``linha-0`` e, da mesma forma, as duas linhas seguintes são alternadas com suas respectivas classes.

Agora, precisamos chamar esta função toda vez que o botão é clicado, então adicionaremos um ``event listener`` no botão fora da função.

```js
botao.addEventListener("click", alternar);
```

**Explicação:** Agora, sempre que o botão for clicado, a função ``alternar()`` será chamada.

Salve e reduza a largura da janela para 450 px ou menos. Clique duas vezes no botão para abrir e fechar o menu. Confira se também funciona com Tab e Enter.

![Barra de navegação responsiva](https://cdn.hackclub.com/01a2b5ca-01e0-7339-865c-dd68e4960d8a/Imagem12.gif)

## Parte 4: O Fim

Agora eu entrego este projeto a vocês! É totalmente seu agora!

Aqui estão algumas coisas que você pode fazer:

  1. Tente atualizar todas as barras de navegação que você já construiu referentes a esta oficina!
  2. Tente implementá-la de tal forma que seja sempre uma barra lateral e não no topo!
  3. Tente fazer a barra de navegação saltar de cima ou de baixo, ao invés de vir da esquerda.
  4. Tente pensar em ideias mais originais sobre como você pode melhorar este projeto.

Agora que você terminou de construir este maravilhoso projeto, compartilhe sua bela criação com outras pessoas! Lembre-se, é só mandar a URL do seu projeto!
