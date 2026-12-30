---
title: "Calculadora Simples"
description: "Crie uma calculadora com React.js"
lang: "pt-BR"
source: "https://workshops.hackclub.com/react_calculator/pt-br/"
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

Hoje, construiremos uma calculadora com React simples, mas muito divertida.

![Calculadora Simples](https://cdn.hackclub.com/01a28fef-c44d-71c6-85a4-6f77117f63b0/0image.png)

## Parte 1: Pré-requisitos

Vale a pena conhecer os conceitos básicos de [React](https://pt-br.react.dev/learn), como componentes, JSX e props.

## Parte 2: Configuração

Instale a versão LTS do [Node.js](https://nodejs.org/) e crie um projeto React com o Vite no terminal. Se aparecer a opção de iniciar o servidor automaticamente, escolha não.

```sh
npm create vite@latest calculadora -- --template react
cd calculadora
npm install
npm install mathjs
npm run dev
```

Abra a pasta `calculadora` no editor e a URL que apareceu no terminal no navegador.

### 1) O código inicial

Remova a importação de `./index.css` em `src/main.jsx`. Crie `src/styles.css` para organizar a página e `src/components/components.css` para os botões e o visor.

```css title="src/styles.css"
body { margin: 0; font-family: sans-serif; }
.App { text-align: center; }
.calc-wrapper { max-width: 320px; margin: auto; }
.linha { display: flex; }
```

```css title="src/components/components.css"
.input { background: #222; color: white; min-height: 2rem; text-align: right; overflow-wrap: anywhere; }
.input, .botao { font-size: 1.5rem; padding: 1rem; }
.botao { flex: 1; border: 1px solid white; cursor: pointer; }
.operacao { background: #ffd166; }
.btn-igual { background: #087969; color: white; }
```

Substitua o conteúdo de `src/App.jsx` por este código.

```jsx
import { useState } from 'react';
import './styles.css';

const arrOperacoes = ['*', '/', '+', '.', '-'];

export default function App() {
  return (
    <div className="App">
      <h1>Calculadora com React</h1>
      <div className="calc-wrapper"></div>
    </div>
  );
}
```

Explicação: Aqui, `useState` já é importado para você, pois o utilizaremos na parte final do workshop. A seguir, há um conjunto contendo todos os operadores básicos. O componente `App` simplesmente renderiza um cabeçalho e um `div` com um `nome de classe` de `calc-wrapper` por enquanto.

Crie `src/components/Botao.jsx` na mesma pasta de `components.css`.

### 2) Criação do componente 'Botao'.

Vamos começar a construir o componente `Botao`.

Primeiro vamos criar uma função `ehNum` dentro do componente que verifica se o valor é um número ou não.

```jsx
const Botao = () => {
  const ehNum = (val) => {
    if (!isNaN(val) || val === 'C' || val === '.') {
      return true;
    }
    return false;
  };
};
```

Explicação: Criamos uma função chamada `ehNum` que aceita um `val` como argumento. Em seguida, ela verifica se o `val` é um número, `C` (limpar) ou um decimal (`.`), se alguma das condições for verdadeira, ela retorna `verdadeiro`, ou então, simplesmente retorna `falso`.

Em seguida, criaremos uma função para verificar se um valor é ou não um sinal de igual.

```jsx
const Botao = () => {
  // ...

  const ehIgual = (val) => {
    if (val === '=') {
      return true;
    }
    return false;
  };
};
```

Explicação: Esta é uma função bastante simples que aceita um valor como argumento e verifica se o valor é ou não um sinal igual e retorna `verdadeiro`/`falso` de acordo.

Agora é hora de renderizar jsx neste componente. Isto vai ser um pouco complicado e faremos uso de `props`. Portanto, tente se concentrar e entender o que estamos escrevendo e você certamente não ficará confuso.

Haverá 3 props principais que estaremos utilizando neste componente.

1. `children` - Essa prop é o valor que será passado para as tags de abertura e fechamento do componente.

Exemplo:

```jsx
<Botao>7</Botao> // Aqui, 7 é a children do componente.
```

2. `onClick` - Essa prop irá simplesmente armazenar as funções que criaremos mais tarde para nossa calculadora. Esta função será passada para o valor `onClick` do botão.

3. `isInput` - Essa prop funcionará como um booleano para nós e nos ajudará a determinar se o componente renderizará ou não o valor do estado da `input` (entrada).

**NOTA:** Ainda não criamos o estado da `input`, mas o faremos em poucos minutos.

```jsx
const Botao = ({ children, onClick, isInput }) => { // <-- Props
  // Mantenha aqui as funções ehNum e ehIgual que você acabou de criar.

  return (
    <>
      {isInput ? (
        <div className="input">{children}</div>
      ) : (
        <button
          className={`botao-wrapper botao ${ehIgual(children) ? "btn-igual" : ""} ${ehNum(children) ? "" : "operacao"}`}
          onClick={() => onClick?.(children)}>
          {children}
        </button>
      )}
    </>
  );
};
```

Explicação: Primeiro aceitamos as 3 props neste componente. Depois, utilizamos `fragmentos` para serem o elemento pai do `jsx`. Os fragmentos permitem agrupar uma lista de elementos-filhos sem adicionar nodos extras ao DOM.

**NOTA:** `<></>` são conhecidos como fragmentos.

Um [operador ternário](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Conditional_Operator) escolhe o que mostrar. Quando `isInput` é verdadeiro, o componente exibe o visor. Nos demais casos, exibe um botão.

O botão ganha a classe `btn-igual` quando `ehIgual` retorna `true` e a classe `operacao` quando `ehNum` retorna `false`.

Ao clicar, passamos o conteúdo do botão para a função `onClick`. O `?.` permite testar o layout antes de ligar as funções aos botões.

**NOTA:** A função `onClick` será transmitida pelo componente pai a este componente.

E, por último, nós simplesmente renderizamos os `filhos` (children) do componente.

Espero não ter sido vago ao explicar o que o código está fazendo. Se você ainda estiver confuso, tente ler o código e compreender novamente. Ou então, sinta-se à vontade para falar com a gente!

Com isto, terminamos nosso componente `Botao` e agora é hora de renderizá-lo no componente principal (App) e também passar-lhe as `props` apropriadas.

Confira o arquivo `src/components/Botao.jsx` completo.

```jsx
import "./components.css";

const Botao = ({ children, onClick, isInput }) => {
  const ehNum = (val) => {
    if (!isNaN(val) || val === "C" || val === ".") {
      return true;
    }
    return false;
  };

  const ehIgual = (val) => {
    if (val === "=") {
      return true;
    }
    return false;
  };

  return (
    <>
      {isInput ? (
        <div className="input">{children}</div>
      ) : (
        <button
          className={`botao-wrapper botao ${
            ehIgual(children) ? "btn-igual" : ""
          } ${ehNum(children) ? "" : "operacao"}`}
          onClick={() => onClick?.(children)}
        >
          {children}
        </button>
      )}
    </>
  );
};

export default Botao;
```

Você está se saindo muito bem até agora! Recomendo que você relaxe e faça uma pausa de 5 minutos!

![Um sapo bonito relaxando como eu lhe disse](https://cdn.hackclub.com/01a2b495-405e-7f60-9be0-f9a561c7ba06/giphy.gif)

### 3) Criando o componente 'App'.

Volte a `src/App.jsx`. Mantenha os imports e `arrOperacoes`, adicione a importação de `Botao` e substitua a função `App` por esta versão.

```jsx
import Botao from "./components/Botao";

export default function App() {
  return (
    <div className="App">
      <h1>Calculadora com React</h1>
      <div className="calc-wrapper">
        <Botao isInput></Botao>
        <div className="linha">
          <Botao>7</Botao>
          <Botao>8</Botao>
          <Botao>9</Botao>
          <Botao>/</Botao>
        </div>
      </div>
    </div>
  )
}
```

A prop `isInput` transforma o primeiro componente no visor. Os outros recebem os valores `7`, `8`, `9` e `/` em `children`. A regra `display: flex` os coloca lado a lado.

Sua visualização deve estar parecida com isto:

![Preview output do código escrito até agora](https://cdn.hackclub.com/01a28fef-c6bc-7c37-9492-a7ee4b0c4eac/0image.png)

Excelente! Perguntando-se como eles adquiriram cores diferentes, mesmo que fossem o mesmo componente? É por isso que criamos as funções `ehNum()` e `ehIgual()`. Eles verificam qual é o valor das crianças e dão o `nome da classe` de acordo! Não é legal?

Você percebeu que o primeiro componente `Botao` parece diferente dos outros? Isto porque o componente `isInput` é verdadeiro para aquele componente e a maneira como construímos nosso componente `Botao` é verificando se o componente `isInput` é verdadeiro e assim, exibiremos um `div` diferente!

Acabamos de criar os 4 botões de nossa calculadora! 

**Desafio:** Você consegue adicionar o resto dos botões de maneira semelhante?

**Dicas:**

1. Use linhas para cada grupo de botões.

2. Verifique como é o projeto final e tente implementar da mesma maneira!

-------------------

Substitua apenas a função `App`. Mantenha as importações e a constante `arrOperacoes`.

```jsx
export default function App() {
  return (
    <div className="App">
      <h1>Calculadora com React</h1>
      <div className="calc-wrapper">
        <Botao isInput></Botao>
        <div className="linha">
          <Botao>7</Botao>
          <Botao>8</Botao>
          <Botao>9</Botao>
          <Botao>/</Botao>
        </div>
        <div className="linha">
          <Botao>4</Botao>
          <Botao>5</Botao>
          <Botao>6</Botao>
          <Botao>*</Botao>
        </div>
        <div className="linha">
          <Botao>1</Botao>
          <Botao>2</Botao>
          <Botao>3</Botao>
          <Botao>+</Botao>
        </div>
        <div className="linha">
          <Botao>.</Botao>
          <Botao>0</Botao>
          <Botao>C</Botao>
          <Botao>-</Botao>
        </div>
        <div className="linha">
          <Botao>=</Botao>
        </div>
      </div>
    </div>
  );
}
```

Agora, sua janela de preview deve estar assim:

![Preview!](https://cdn.hackclub.com/01a28fef-c92c-71f7-90db-436252a38837/0image.png)

Agora acabamos a UI de nossa calculadora! Agora tudo o que resta é fazer as funções apropriadas para que nossa calculadora funcione, bem como passar as `props` apropriadas para os `Botoes`!

![Woohoo, você fez um ótimo trabalho!](https://cdn.hackclub.com/01a2b495-4c81-7640-b28c-b0007944e7dc/giphy.gif)

## 4) Criando as funções de nossa calculadora.

Agora vamos guardar os números e operadores em `input`. Nas próximas etapas, mantenha o `return` com os botões onde aparece `// ...` e coloque as funções novas antes dele.

```jsx
export default function App() {
  const [input, setInput] = useState(""); // Cria o estado

  // ...
}
```

A seguir, vamos criar uma função que armazenará os números clicados pelo usuário no estado da `input` (entrada).

**NOTA:** Vamos criar funções separadas para operadores e números, pois não queremos a capacidade de pressionar os operadores mais de uma vez simultaneamente, mas os números podem ser pressionados quantas vezes quisermos. Se você estiver confuso, não se preocupe! Você entenderá em um minuto.

```jsx
export default function App() {
  const [input, setInput] = useState("");

  function insereNum(val) {
    setInput(input + val);
  }

  // ...
}
```

Explicação: Criamos uma função `insereNum` que pegará `val` como argumento. Em seguida, simplesmente anexamos `val` ao valor atual armazenado na `input` (entrada).

Agora, faremos uma função similar, mas um pouco mais complicada para os operadores. Não se preocupe, será um pouco confuso se você olhar para ela na primeira vez.

```jsx
function insereOperacao(val) {
  if (!input || arrOperacoes.includes(input.at(-1))) return;
  const ultimoNumero = input.split(/[+*/-]/).pop();
  if (val === "." && ultimoNumero.includes(".")) return;
  setInput(input + val);
}
```

A primeira condição evita começar a conta com um operador ou digitar dois operadores seguidos. `input.at(-1)` devolve o último caractere do visor.

Para digitar um decimal, separamos os números nos sinais de operação e examinamos o último deles. Assim podemos escrever `1.2+3.4`, mas evitamos `1.2.3`.

No início de `src/App.jsx`, junto dos outros imports, importe a biblioteca `mathjs` que instalamos na configuração.

```jsx
import * as math from "mathjs";
```

Agora, cada função dentro da biblioteca é armazenada em `math`.

A seguir, vamos criar uma função para avaliar nossos cálculos.

```jsx
function calcular() {
  if (!input || arrOperacoes.includes(input.at(-1))) return;
  try {
    const resultado = math.evaluate(input);
    if (!Number.isFinite(resultado)) throw new Error();
    setInput(String(resultado));
  } catch {
    alert("Conta inválida. Aperte C para limpar.");
  }
}
```

Só calculamos expressões completas. A biblioteca [mathjs](https://mathjs.org/docs/expressions/parsing.html) avalia a conta. Como o visor guarda texto, convertemos o resultado com `String` antes de continuar. Se a conta falhar ou der um valor infinito, como em `1/0`, mostramos um aviso.

E aqui nós completamos todas as funções necessárias para que a calculadora funcione!

A última coisa que resta é passar as `props` apropriados para os componentes do `Botao` que completarão nosso projeto!

## 5) Passando as 'props' apropriadas para os Componentes 'Botao'.

No primeiro `Botao`, passe a prop `isInput` e coloque `input` entre as tags para mostrar o valor no visor.

```jsx
return (
  <div className="App">
    <h1>Calculadora com React</h1>
    <div className="calc-wrapper">
      <Botao isInput>{input}</Botao>
      {/* ... */}
    </div>
  </div>
)
```

Em seguida, para cada `Botao` que tem um número como `children` (filhos), nós passaremos `onClick={insereNum}` a ele. E para cada `Botao` que tem um operador como `children` (incluindo o decimal `.`) passaremos `onClick={insereOperacao}` como prop para ele.

Para o botão que tem `=` como children, passaremos a prop `onClick={calcular}` para ele.

Finalmente, para o botão `C` (limpar) como children, vamos passar `onClick` e também criar uma função inline que simplesmente limpará o estado.

Agora substitua o `return` da função `App` pelo trecho completo abaixo.

```jsx
return (
  <div className="App">
    <h1>Calculadora com React</h1>
    <div className="calc-wrapper">
      <Botao isInput>{input}</Botao>
      <div className="linha">
        <Botao onClick={insereNum}>7</Botao>
        <Botao onClick={insereNum}>8</Botao>
        <Botao onClick={insereNum}>9</Botao>
        <Botao onClick={insereOperacao}>/</Botao>
      </div>
      <div className="linha">
        <Botao onClick={insereNum}>4</Botao>
        <Botao onClick={insereNum}>5</Botao>
        <Botao onClick={insereNum}>6</Botao>
        <Botao onClick={insereOperacao}>*</Botao>
      </div>
      <div className="linha">
        <Botao onClick={insereNum}>1</Botao>
        <Botao onClick={insereNum}>2</Botao>
        <Botao onClick={insereNum}>3</Botao>
        <Botao onClick={insereOperacao}>+</Botao>
      </div>
      <div className="linha">
        <Botao onClick={insereOperacao}>.</Botao>
        <Botao onClick={insereNum}>0</Botao>
        <Botao onClick={() => setInput("")}>C</Botao>
        <Botao onClick={insereOperacao}>-</Botao>
      </div>
      <div className="linha">
        <Botao onClick={calcular}>=</Botao>
      </div>
    </div>
  </div>
);
```

Confira se `7 + 8 =` mostra `15`. Depois, aperte `×` (a tecla `*` da calculadora), `2` e `=`. Apareceu `30`? Teste também o botão `C` e uma conta com decimais.

![calculadora funcional](https://cdn.hackclub.com/01a28fef-ce75-7d33-b3d8-515a4a96a2d7/0final_preview.gif)

## Parte 4: O Fim

Você deve estar muito orgulhoso de ter construído esta calculadora incrível!

![yay](https://cdn.hackclub.com/01a2b487-60e3-7f10-805c-03600b6aa45b/giphy.gif)

Salve os arquivos. Para reabrir o projeto, execute `npm run dev` na pasta `calculadora`.

Agora é com você! Faça coisas loucas com este projeto!

Aqui estão algumas ideias para você:

1. Adicionar mais botões à calculadora, tais como quadrado, raiz quadrada, etc.  

2. Adicione o suporte ao teclado à sua calculadora!  
[Exemplo](https://another-simple-calculator.vercel.app/).

Confira também estes exemplos legais!

1. [Exemplo 1](https://codepen.io/giana/pen/GJMBEv)

2. [Exemplo 2](https://codepen.io/tbremer/pen/wKpaWe)

3. [Exemplo 3](https://codepen.io/anthonykoch/pen/xVQOwb)

Mostre a calculadora a um amigo e peça que teste as operações em sequência.
