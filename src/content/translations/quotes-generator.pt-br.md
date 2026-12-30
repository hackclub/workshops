---
title: "Gerador de Citações"
description: "Crie um gerador de citações aleatórias com React"
lang: "pt-BR"
source: "https://workshops.hackclub.com/quotes_generator/pt-br/"
authors:
  - { name: "faisalsayed10", github: "faisalsayed10" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

Neste workshop, vamos construir um gerador de citações aleatórias usando uma API no React. Ao final, você terá aprendido a lidar com APIs no React, bem como alguns conceitos interessantes como React Hooks!

![Gerador de Citações](https://cdn.hackclub.com/01a2b5c9-f5b5-72f3-bc42-a665aa0fd349/final.png)

## Parte 1: Pré-requisitos

Vale a pena conhecer os conceitos básicos do [React](https://pt-br.react.dev/learn), como componentes e props.

## Parte 2: Configuração

Abra o [modelo de React no Vite](https://vite.new/react). Em `src/main.jsx` remova a importação de `./index.css`. Crie `src/styles.css` com estes estilos.

```css title="src/styles.css"
body { margin: 0; font-family: system-ui, sans-serif; background: #f4f5f8; }
.App { max-width: 34rem; margin: 10vh auto; padding: 2rem; text-align: center; }
.App p { font-size: 1.4rem; }
button { background: #b52344; color: white; border: 0; padding: 1rem; cursor: pointer; }
```

## Parte 3: Construindo o projeto

### 1) Inspecionando o código inicial

O arquivo `src/main.jsx` mostra o componente `App` na página. Substitua o conteúdo de `src/App.jsx` por este exemplo.

```jsx
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <p>Olá Mundo</p>
    </div>
  );
}
```

Este código simplesmente renderiza `Olá Mundo` em seu navegador.

Agora que sabemos em que lugar estamos com nosso código, é hora de começar!

### 2) A UI

Mantenha a importação dos estilos e substitua a função `App` por esta versão.

```jsx
export default function App() {
  return (
    <div className="App">
      <h1 className="titulo">Gerador de Citações</h1>
      <p className="citacoes">Isso é uma citação</p>
      <p className="autor">- nome do autor</p>
      <button className="botao">Nova Citação</button>
    </div>
  );
}
```

Construímos uma UI bem básica para nosso projeto e tudo é autoexplicativo aqui. O `botão` não funciona no momento e também não fizemos nenhuma `chamada API`. Portanto, vamos começar a adicionar a funcionalidade principal.

Esta é a aparência de sua janela de preview:

![Janela de preview](https://cdn.hackclub.com/01a2b5c9-f663-7bf3-84a7-f484dc5ddfe8/preview.png)

### 3) Como buscar as citações

Abra a [API do DummyJSON](https://dummyjson.com/quotes). A propriedade `quotes` guarda uma lista. Cada objeto tem dois campos que nos interessam, `quote` para a citação e `author` para o nome de quem a disse.

Substitua os imports de `src/App.jsx` pelos seguintes e defina o endereço da API antes de `App`.

```jsx
import { useEffect, useState } from "react";
import "./styles.css";

const url = "https://dummyjson.com/quotes";
```

Como sortear uma citação? `Math.random()` devolve um número entre 0 e 1, sem incluir o 1. Multiplicamos pelo tamanho da lista e arredondamos para baixo com `Math.floor`. Com cinco citações, os índices possíveis vão de 0 a 4.

Acrescente as duas funções antes de `App`. Ao receber a lista como argumento, `sortear` pode consultar o tamanho dela. Se a lista estiver vazia ou a consulta falhar, lançamos um erro.

```jsx
function sortear(lista) {
  if (!lista.length) throw new Error("Lista vazia");
  const i = Math.floor(Math.random() * lista.length);
  return lista[i];
}

async function buscarCitacao() {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const dados = await res.json();
  return sortear(dados.quotes);
}
```

O primeiro `await` espera a resposta de `fetch` e o segundo converte o corpo JSON num objeto JavaScript. Para conferir o que chegou, adicione `console.log(dados.quotes)` logo antes de `return sortear(dados.quotes)` e abra o console ao terminar a próxima etapa.

### 4) Como atualizar a tela

Dentro de `App`, antes do `return`, adicione o estado e a função que o atualiza. Com `try` e `catch` podemos mostrar uma mensagem se a consulta falhar. O [`useEffect`](https://pt-br.react.dev/reference/react/useEffect) busca a primeira citação quando o componente aparece. O array vazio evita repetir a consulta a cada atualização.

```jsx
  const [citacao, setCitacao] = useState({ quote: "Carregando…" });

  async function atualizar() {
    try {
      setCitacao(await buscarCitacao());
    } catch {
      setCitacao({ quote: "Não foi possível carregar as citações. Tente de novo." });
    }
  }

  useEffect(() => {
    atualizar();
  }, []);
```

Troque o `return` de `App` pelo trecho abaixo. O texto muda quando chamamos `setCitacao`. Se faltar o nome, `||` permite mostrar “Autoria desconhecida”. O botão recebe `atualizar` sem parênteses para que o React chame a função ao clicar.

```jsx
  return (
    <div className="App">
      <h1 className="titulo">Gerador de citações</h1>
      <p className="citacoes">{citacao.quote}</p>
      <p className="autor">{citacao.author || "Autoria desconhecida"}</p>
      <button className="botao" onClick={atualizar}>Nova citação</button>
    </div>
  );
```

<details>
<summary>Código completo de src/App.jsx</summary>

```jsx
import { useEffect, useState } from "react";
import "./styles.css";

const url = "https://dummyjson.com/quotes";

function sortear(lista) {
  if (!lista.length) throw new Error("Lista vazia");
  const i = Math.floor(Math.random() * lista.length);
  return lista[i];
}

async function buscarCitacao() {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  const dados = await res.json();
  return sortear(dados.quotes);
}

export default function App() {
  const [citacao, setCitacao] = useState({ quote: "Carregando…" });

  async function atualizar() {
    try {
      setCitacao(await buscarCitacao());
    } catch {
      setCitacao({ quote: "Não foi possível carregar as citações. Tente de novo." });
    }
  }

  useEffect(() => {
    atualizar();
  }, []);

  return (
    <div className="App">
      <h1 className="titulo">Gerador de citações</h1>
      <p className="citacoes">{citacao.quote}</p>
      <p className="autor">{citacao.author || "Autoria desconhecida"}</p>
      <button className="botao" onClick={atualizar}>Nova citação</button>
    </div>
  );
}
```

</details>

Este é o nosso projeto final:
![Visualização final](https://cdn.hackclub.com/01a2b5c9-f827-78b3-8211-bd25a03fe40d/gifinal.gif)

Yay! Acabamos! Aprendemos como lidar com APIs no React e construímos um gerador de citações aleatórias simples, mas muito massa!!

![Yaaaay](https://cdn.hackclub.com/01a2b48f-dc36-72ca-92b9-4c2fc7342573/giphy.gif)

## Parte 4: O Fim

Atualize a página e clique em **Nova citação** algumas vezes. A mesma citação pode sair de novo, faz parte do sorteio! Para testar, troque o caminho `/quotes` por `/rota-inexistente`. Apareceu a mensagem de erro? Restaure o endereço antes de continuar.

1. Mostre três citações de uma vez.
2. Adicione um botão para voltar à citação anterior.
3. Experimente usar uma lista de frases escritas pela turma.
