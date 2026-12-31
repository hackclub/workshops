---
title: "App de Tarefas"
description: "Crie um app de tarefas full-stack usando React e Firebase"
lang: "pt-BR"
source: "https://workshops.hackclub.com/full_stack_todo_app/pt-br/"
authors:
  - { name: "giridhar7632", github: "giridhar7632" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

## App de Tarefas

A combinação do React e do Firebase pode levar os aplicativos da web a um nível inovador. Neste workshop, você criará um aplicativo de tarefas incrível e completo usando React para front-end e o banco de dados em tempo real do Firebase como back-end. Ao final deste workshop, você aprenderá sobre Forms no React e a implementação de operações CRUD usando o Firebase.

Vamos construir algo semelhante a isso. 👇

![App de Tarefas Final](https://cdn.hackclub.com/019c258c-156e-7069-bf45-453ad59a823c/0todo_app.png)

Este workshop deve levar cerca de duas horas para ser concluído.

## Pré-requisitos

- Você deve ter um conhecimento básico de HTML, CSS e JavaScript.
- Você também deve conhecer alguns conceitos dos recursos ES6 do JavaScript.
- Você deve estar familiarizado com os fundamentos dos Hooks no React.
- Também é bom se você tiver um pouco de conhecimento sobre o Firebase. Mas não se preocupe, vamos cobrir tudo do zero.

## Ambiente de Programação

Instale a versão LTS do [Node.js](https://nodejs.org/). Abra o terminal e crie um projeto React com o Vite. Se ele oferecer a opção de instalar e iniciar o projeto automaticamente, escolha não.

```sh
npm create vite@latest app-tarefas -- --template react
cd app-tarefas
npm install
npm install firebase
```

Abra a pasta `app-tarefas` no editor. Para usar os ícones, adicione esta linha ao `<head>` de `index.html`, na raiz do projeto.

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />
```

Remova a importação de `./index.css` em `src/main.jsx` e substitua o conteúdo de `src/App.css` por estes estilos.

```css title="src/App.css"
body {
  margin: 0;
  background: #f3f4f8;
  font-family: system-ui, sans-serif;
}

.App {
  max-width: 480px;
  margin: 0 auto;
  padding: 32px 16px;
  color: #1f2d3d;
}

.App h1 {
  text-align: center;
}

.input {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.input input {
  flex: 1;
  min-width: 0;
  padding: 12px;
  border: 1px solid #c5cbd6;
  border-radius: 8px;
  font-size: 16px;
}

button {
  border: 0;
  border-radius: 8px;
  padding: 12px;
  color: white;
  font-size: 16px;
  cursor: pointer;
}

.add-btn {
  background: #338eda;
}

.add-btn i {
  margin-right: 8px;
}

.del-btn {
  background: #ec3750;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  padding: 8px 16px;
  border-radius: 8px;
  background: white;
}

.task {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.task p {
  margin: 0;
  overflow-wrap: anywhere;
}
```

Para testar, substitua `src/App.jsx` por este componente.

```jsx title="src/App.jsx"
import './App.css'

export default function App() {
  return <div className="App"><h1>App de Tarefas</h1></div>
}
```

Execute `npm run dev` e abra o endereço que aparecer no terminal. Apareceu o título? Podemos continuar!

## Criando o projeto no Firebase

No [console do Firebase](https://console.firebase.google.com/), entre com uma conta do Google e crie um projeto novo. Você pode deixar o Analytics desativado.

1. Em **Authentication**, abra **Método de login**, ative **Anônimo** e salve. O [login anônimo](https://firebase.google.com/docs/auth/web/anonymous-auth) dá ao navegador um identificador de usuário. Cada pessoa terá sua própria lista.
2. Abra **Realtime Database**, clique em **Criar banco de dados**, selecione uma região e comece no **modo bloqueado**. Copie o endereço do banco que aparece na aba **Dados**.
3. Na aba **Regras** desse banco novo, coloque as regras abaixo e clique em **Publicar**.

```json
{
  "rules": {
    "tarefas": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

Aqui, `$uid` é a parte do caminho que identifica o dono da lista. As [regras do banco](https://firebase.google.com/docs/database/security) só permitem ler ou gravar em `tarefas/$uid` quando o ID da sessão corresponde ao ID do caminho. Use dados de teste. Se você apagar os dados do navegador, pode perder o acesso à lista anônima.

## Conectando o app

Volte à visão geral do projeto, clique em **Adicionar app** e escolha o ícone da Web (`</>`). Dê um apelido ao app e registre-o. Na configuração exibida, copie o objeto `firebaseConfig`. Substitua o objeto de exemplo abaixo pelo seu e confira se `databaseURL` contém o endereço exato que você copiou. Se o campo estiver faltando, adicione-o.

```js title="src/Firebase.js"
import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: 'SUA_CHAVE_WEB',
  authDomain: 'SEU_PROJETO.firebaseapp.com',
  databaseURL: 'URL_DO_BANCO',
  projectId: 'SEU_PROJETO',
  appId: 'ID_DO_APP'
}

const app = initializeApp(firebaseConfig)
export const db = getDatabase(app)
const { user } = await signInAnonymously(getAuth(app))
export const caminho = `tarefas/${user.uid}`
```

O SDK da Web usa essa configuração para encontrar o projeto. As regras controlam o acesso aos dados. Nunca coloque uma chave privada de conta de serviço no app. Com `await`, esperamos o login terminar antes de montar o caminho de cada lista.


## Operações CRUD

CRUD significa Create, Read, Update e Delete. (Criar, Ler, Atualizar e Excluir)

Essas são as quatro operações mais básicas que podem ser executadas com a maioria dos sistemas de banco de dados tradicionais e são as bases para interagir com qualquer banco de dados.


Se você quiser aprender mais sobre a teoria sobre CRUD, dê uma olhada [aqui](https://en.wikipedia.org/wiki/Create,_read,_update_and_delete)

## Criando o App de Tarefas

Vamos criar a interface do App de Tarefas para realizar operações CRUD.

Crie uma nova pasta dentro do diretório `src` e nomeie-a como `components`. Todos os nossos componentes do App de Tarefas estarão nesta pasta.

## Inserindo uma Tarefa

Crie `src/components/Input.jsx`. Vamos montar o componente que recebe o texto de uma tarefa e exportá-lo para usar em `App.jsx`.

```jsx
function Input() {
  return <div className="input"></div>;
}

export default Input;
```

No início do arquivo, importe o banco e o caminho da lista do usuário.

```jsx
import { db, caminho } from '../Firebase';
```

Adicione um `input` e um botão `Adicionar Tarefa` com uma classe `add-btn` dentro do elemento `div`.

```jsx
<div className="input">
  <input type="text" placeholder="Digite uma tarefa..." />
  <button className="add-btn">
    <i className="fa fa-plus-circle" aria-hidden="true"></i>
    <span id="btn-text">Adicionar Tarefa</span>
  </button>
</div>
```

O `<i>` exibe o ícone de adição do Font Awesome que carregamos em `index.html`.

Vamos usar um [campo controlado](https://pt-br.react.dev/reference/react-dom/components/input). O valor mostrado em `value` vem do estado do React e o evento `onChange` atualiza esse estado a cada mudança.

Crie um valor de estado e atualize-o toda vez que a entrada mudar usando a função `handleChange`.

```jsx
import { useState } from 'react';
import { db, caminho } from '../Firebase';

function Input() {
  const [tarefa, setTarefa] = useState(''); // <–– cria a variável de estado

  function handleChange(e) {
    setTarefa(e.target.value); // <–– atualiza o valor do estado
  }

  return (
    <div className="input">
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={tarefa}
        onChange={handleChange}
      />
      <button className="add-btn">
        <i className="fa fa-plus-circle" aria-hidden="true"></i>
        <span id="btn-text">Adicionar Tarefa</span>
      </button>
    </div>
  );
}

export default Input;
```

## Operação Criar

Vamos adicionar os dados inseridos no banco de dados quando o usuário clicar no botão `Adicionar Tarefa`.

Adicione um atributo `onClick` que invoca a função `handleClick`.

```jsx
<button className="add-btn" onClick={handleClick}>
  <i className="fa fa-plus-circle" aria-hidden="true"></i>
  <span id="btn-text">Adicionar Tarefa</span>
</button>
```

O [Realtime Database](https://firebase.google.com/docs/database/web/read-and-write) organiza os dados numa árvore JSON. A função `ref` aponta para um lugar dessa árvore. Com `push`, adicionamos uma tarefa com uma chave única sem sobrescrever as tarefas anteriores.

Acrescente este import no início de `Input.jsx`.

```js
import { ref, push } from 'firebase/database';
```

Depois de `handleChange`, dentro de `Input`, adicione esta função.

```js
async function handleClick() {
  const texto = tarefa.trim();
  if (!texto) return;
  try {
    await push(ref(db, caminho), { tarefa: texto, feita: false });
    setTarefa('');
  } catch {
    alert('Não foi possível salvar a tarefa. Confira as regras do banco.');
  }
}
```

A função `trim` remove os espaços das pontas. Se sobrar algum texto, gravamos a tarefa com `feita: false`. Só limpamos o campo depois que a gravação termina.

Seu código final no arquivo Input.jsx deve se parecer com isso.

```jsx
import { useState } from 'react';
import { ref, push } from 'firebase/database';
import { db, caminho } from '../Firebase';

function Input() {
  const [tarefa, setTarefa] = useState('');

  function handleChange(e) {
    setTarefa(e.target.value);
  }
  async function handleClick() {
    const texto = tarefa.trim();
    if (!texto) return;
    try {
      await push(ref(db, caminho), { tarefa: texto, feita: false });
      setTarefa('');
    } catch {
      alert('Não foi possível salvar a tarefa. Confira as regras do banco.');
    }
  }

  return (
    <div className="input">
      <input
        type="text"
        placeholder="Digite uma tarefa..."
        value={tarefa}
        onChange={handleChange}
      />
      <button className="add-btn" onClick={handleClick}>
        <i className="fa fa-plus-circle" aria-hidden="true"></i>
        <span id="btn-text">Adicionar Tarefa</span>
      </button>
    </div>
  );
}

export default Input;
```

Substitua o conteúdo de `src/App.jsx` pelo código abaixo e adicione uma tarefa.

```jsx
import Input from './components/Input';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>App de Tarefas</h1>
      <Input />
    </div>
  );
}

export default App;
```

Confira a aba **Dados** do Realtime Database. Em `tarefas`, você deve ver o ID do usuário, uma chave criada por `push` e os campos `tarefa` e `feita`. Se a página não carregar, confira o console do navegador, o endereço do banco e se o login anônimo está ativado.

## Criando listas de tarefas

Crie `src/components/ListaDeTarefas.jsx` e monte o componente que vai mostrar a lista.

```jsx
import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { db, caminho } from '../Firebase';

function ListaDeTarefas() {
  // Adicione o estado e o efeito aqui.
  return <div className="todo-list"></div>;
}

export default ListaDeTarefas;
```

## Operação Ler

Vamos então ler os dados no banco de dados, buscá-los em um array e exibi-los na tela.

Dentro de `ListaDeTarefas`, antes de `return`, crie um estado para guardar a lista. Ele começa com um array vazio.

```jsx
const [listaDeTarefas, setListaDeTarefas] = useState([]); // <—— variável de estado
```

Queremos receber as tarefas assim que o componente aparecer e toda vez que a lista mudar. Para isso, use `onValue` dentro de `useEffect`, logo depois de declarar o estado.

```jsx
useEffect(() => {
  const listaRef = ref(db, caminho);
  return onValue(listaRef, snapshot => {
    const tarefas = snapshot.val() ?? {};
    const lista = Object.entries(tarefas).map(([id, dados]) => ({ ...dados, id }));
    setListaDeTarefas(lista);
  });
}, []);
```

O Firebase nos entrega uma cópia dos dados, chamada `snapshot`. Se a lista estiver vazia, `snapshot.val()` devolve `null`. Nesse caso, usamos um objeto vazio. Com `Object.entries`, obtemos pares de chave e valor. O `map` transforma cada par num objeto com os campos da tarefa e o `id` que vamos usar para alterá-la.

O retorno de `onValue` é uma função que interrompe a escuta. Ao devolvê-la de `useEffect`, garantimos que o React encerre a escuta quando o componente sair da página.

Substitua o `return` do componente pelo trecho abaixo. Quando não houver tarefas, `map` devolverá um array vazio.

```jsx
return (
  <div className="todo-list">
    {listaDeTarefas.map(item => <p key={item.id}>{item.tarefa}</p>)}
  </div>
);
```

Agora mostre a lista logo depois do campo. Seu `src/App.jsx` deve ficar assim.

```jsx title="src/App.jsx"
import Input from './components/Input'
import ListaDeTarefas from './components/ListaDeTarefas'
import './App.css'

export default function App() {
  return (
    <div className="App">
      <h1>App de Tarefas</h1>
      <Input />
      <ListaDeTarefas />
    </div>
  )
}
```

Adicione duas tarefas e atualize a página. As duas devem continuar na lista.


Até agora, realizamos as operações **Create** e **Read**. Meio caminho feito!!!🙌


Vamos continuar a trabalhar com as operações **Update** e **Delete**.

## Criando Item Tarefa

Crie `src/components/Tarefa.jsx`. O componente vai receber os dados de uma tarefa pela prop `tarefa`.

```jsx
import { db, caminho } from '../Firebase';

function Tarefa({ tarefa }) {
  return <div className="todo-item">{tarefa.tarefa}</div>;
}

export default Tarefa;
```

Em `ListaDeTarefas.jsx`, adicione `import Tarefa from './Tarefa'` no início e troque o `return` da lista por este trecho.

```jsx
return (
  <div className="todo-list">
    {listaDeTarefas.map(tarefa => <Tarefa tarefa={tarefa} key={tarefa.id} />)}
  </div>
)
```

O `map` cria um componente `Tarefa` para cada item. Passamos os dados na prop `tarefa` e usamos o ID como `key` para o React identificar o item mesmo quando a lista mudar. Veja mais sobre [como renderizar listas](https://pt-br.react.dev/learn/rendering-lists).

Seu componente final ListaDeTarefas deve se parecer com este:

```jsx
import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import Tarefa from './Tarefa';
import { db, caminho } from '../Firebase';

function ListaDeTarefas() {
  const [listaDeTarefas, setListaDeTarefas] = useState([]);
  useEffect(() => {
    const listaRef = ref(db, caminho);
    return onValue(listaRef, snapshot => {
      const tarefas = snapshot.val() ?? {};
      const lista = Object.entries(tarefas).map(([id, dados]) => ({ ...dados, id }));
      setListaDeTarefas(lista);
    });
  }, []);
  return (
    <div className="todo-list">
      {listaDeTarefas.map(tarefa => <Tarefa tarefa={tarefa} key={tarefa.id} />)}
    </div>
  );
}

export default ListaDeTarefas;
```

Em `Tarefa.jsx`, substitua a função `Tarefa` pela versão abaixo. Mantenha as importações e a linha `export default Tarefa`.

```jsx
function Tarefa({ tarefa }) {
  return (
    <div className="todo-item">
      <div className="task">
        <input type="checkbox" />
        <p>{tarefa.tarefa}</p>
      </div>
      <div className="buttons">
        <button aria-label="Excluir tarefa" className="del-btn"><i className="fa fa-trash" aria-hidden="true"></i></button>
      </div>
    </div>
  )
}
```

Agora cada tarefa tem uma caixa de seleção e um botão para excluí-la.

Vamos adicionar funcionalidade aos botões.

## Operação Atualizar

Quando a `caixa de seleção` é marcada, a tarefa é concluída. Vamos atualizar o valor de `feita` para `true`.

Use `onChange` para chamar `completarTarefa` sempre que a caixa mudar. O valor de `checked` indica se a tarefa está concluída.

```jsx
<input type="checkbox" onChange={completarTarefa} checked={ tarefa.feita }/>
```

No início de `Tarefa.jsx`, adicione `import { ref, update } from 'firebase/database'`. Dentro de `Tarefa`, antes do `return`, use `update` para inverter o valor de `feita` sem alterar o texto.

```jsx
function completarTarefa() {
  const tarefaRef = ref(db, `${caminho}/${tarefa.id}`)
  update(tarefaRef, { feita: !tarefa.feita })
    .catch(() => alert('Não foi possível atualizar a tarefa.'))
}
```

O código acima atualiza o `feita` no banco de dados.

Vá para o navegador e verifique se está funcionando.


Além disso, vamos adicionar um estilo para as tarefas feitas antes de nossa função `completarTarefa()`.

```jsx
const feitaEstilo = { // <—— estilo para tarefa feita
    fontStyle: "italic",
    opacity: 0.4,
    textDecoration: "line-through"
}
```

E aplicar esse estilo ao parágrafo que contém nossa tarefa.

```jsx
<p style={tarefa.feita ? feitaEstilo : null} >{tarefa.tarefa}</p>
```

Nosso código até agora:

```jsx
import { ref, update } from 'firebase/database'
import { db, caminho } from '../Firebase';

function Tarefa({ tarefa }) {
  const feitaEstilo = { // <—— estilo para tarefa feita
    fontStyle: "italic",
    opacity: 0.4,
    textDecoration: "line-through"
  }
  function completarTarefa() {
    const tarefaRef = ref(db, `${caminho}/${tarefa.id}`)
    update(tarefaRef, { feita: !tarefa.feita })
      .catch(() => alert('Não foi possível atualizar a tarefa.'))
  }
  return (
    <div className="todo-item">
      <div className="task">
        <input type="checkbox" onChange={completarTarefa} checked={tarefa.feita} />
        <p style={tarefa.feita ? feitaEstilo : null} >{tarefa.tarefa}</p>
      </div>
      <div className="buttons">
        <button aria-label="Excluir tarefa" className="del-btn"><i className="fa fa-trash" aria-hidden="true"></i></button>
      </div>
    </div>
  )
}

export default Tarefa
```

Agora, nossas tarefas concluídas serão estilizadas devidamente.


Vamos adicionar funcionalidade ao nosso botão `deletar`.

## Operação Deletar

Adicione o atributo `onClick` ao botão com a função `deletarTarefa`.

```jsx
<button aria-label="Excluir tarefa" className="del-btn" onClick={ deletarTarefa }>
  <i className="fa fa-trash" aria-hidden="true"></i>
</button>
```

Inclua `remove` na importação de `firebase/database`. Dentro do componente, faça a referência apontar para a tarefa escolhida, incluindo `tarefa.id`. Usar apenas o caminho da lista apagaria todas as tarefas.

```jsx
function deletarTarefa() {
  const tarefaRef = ref(db, `${caminho}/${tarefa.id}`)
  remove(tarefaRef).catch(() => alert('Não foi possível excluir a tarefa.'))
}
```

Nosso componente Tarefa vai ficar assim:

```jsx
import { ref, update, remove } from 'firebase/database'
import { db, caminho } from '../Firebase';

function Tarefa({ tarefa }) {
  const feitaEstilo = {
    fontStyle: "italic",
    opacity: 0.4,
    textDecoration: "line-through"
  }
  function completarTarefa() {
    const tarefaRef = ref(db, `${caminho}/${tarefa.id}`)
    update(tarefaRef, { feita: !tarefa.feita })
      .catch(() => alert('Não foi possível atualizar a tarefa.'))
  }
  function deletarTarefa() {
    const tarefaRef = ref(db, `${caminho}/${tarefa.id}`)
    remove(tarefaRef).catch(() => alert('Não foi possível excluir a tarefa.'))
  }
  return (
    <div className="todo-item">
      <div className="task">
        <input type="checkbox" onChange={completarTarefa} checked={tarefa.feita} />
        <p style={tarefa.feita ? feitaEstilo : null} >{tarefa.tarefa}</p>
      </div>
      <div className="buttons">
        <button aria-label="Excluir tarefa" className="del-btn" onClick={deletarTarefa}><i className="fa fa-trash" aria-hidden="true"></i></button>
      </div>
    </div>
  )
}

export default Tarefa
```

Marque uma tarefa como concluída e atualize a página. Depois, exclua só essa tarefa. A outra continua lá? Abra o app em uma janela anônima para testar se a nova sessão começa com uma lista vazia.

## Hackeando

Agora é sua vez de personalizar.

* Personalize as cores e o layout da lista.
* Peça uma confirmação antes de excluir uma tarefa.
* Adicione filtros para ver as tarefas concluídas ou pendentes.
* Use `update` para editar o texto sem alterar o estado da caixa de seleção.
