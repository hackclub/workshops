---
title: "Login na Web"
description: "Construa uma página de login segura na web usando Firebase & JavaScript"
lang: "pt-BR"
source: "https://workshops.hackclub.com/login_auth/pt-br/"
authors:
  - { name: "tanishq-soni", github: "tanishq-soni" }
  - { name: "gabriellimma", github: "gabriellimma" }
---

Nesta oficina, você vai criar uma página de login com o [Firebase](https://firebase.google.com/).

Firebase é uma plataforma desenvolvida pela Google para a criação de aplicativos móveis e web.

Seu resultado final será algo assim 👇

![live gif](https://cdn.hackclub.com/01a2b5c9-d9b3-7a6e-a1c2-63fa0a274527/logingif0.gif)

### Começando 🚀

Para começar, você precisará ter conhecimento básico de:

- HTML
- CSS
- JavaScript

Então, vamos lá 💨

## Criando um projeto no Firebase 💻

Entre no [console do Firebase](https://console.firebase.google.com/) com sua conta do Google. Selecione a opção de criar um projeto. As imagens mostram uma versão anterior do console, então a posição dos botões pode variar.

![Criar um projeto](https://cdn.hackclub.com/01a2b5c9-dc7c-7040-a73f-c9a793554c34/firebase-2.png)

Aqui você tem que dar um nome ao seu projeto Firebase, tipo `Login-na-web`.

Continue sem ativar o Google Analytics. Se aparecer a opção de assistência por IA, também pode deixá-la desativada. Clique em **Criar projeto**.

![Página de analytics](https://cdn.hackclub.com/01a2b5c9-dd46-7452-9487-575afcd5132a/firebase-3.png)

![Projeto criado](https://cdn.hackclub.com/01a2b5c9-ddfd-7cc0-9b4f-d702e9d1602c/firebase-4.png)

Agora você deve ver `Seu novo projeto está pronto`.

Boaaaa! 🎉 Você acabou de criar um novo projeto Firebase.

## Conectando o Firebase à sua página web 🔗

Na visão geral do projeto, escolha **Adicionar app** e selecione o ícone da Web (`</>`). Dê um apelido ao app, como `login-na-web`, e clique em **Registrar app**.

![Nome do app](https://cdn.hackclub.com/01a2b5c9-df3d-7db9-8279-a80f0c991dd2/firebase-6.png)

Guarde apenas o objeto `firebaseConfig` do exemplo que aparecer, desde a chave de abertura `{` até a chave de fechamento `}`. É ele que identifica seu projeto. Vamos usá-lo uma única vez em `script.js`.

No console, abra **Authentication**. Se for o primeiro acesso, clique em **Começar**. Abra a aba **Método de login**.

![Sign in methods](https://cdn.hackclub.com/01a2b5c9-e172-719f-a422-72c8ede14852/firebase-9.png)

Ative o provedor **E-mail/senha** e clique em **Salvar**.

![Ativando email/senha](https://cdn.hackclub.com/01a2b5c9-e23c-7c13-9ab9-9d156c7dc325/firebase-10.png)

Abra a aba **Usuários** e clique em **Adicionar usuário**.

![Adicionando usuário](https://cdn.hackclub.com/01a2b5c9-e35f-71fe-b7b2-da69c4f15b24/firebase-11.png)

Informe um e-mail seu e uma senha exclusiva para este teste. Confirme em **Adicionar usuário**. O usuário fica cadastrado no Firebase. A senha não deve aparecer no código.

![Adicionando um usuário](https://cdn.hackclub.com/01a2b5c9-e416-759a-bcf8-4590ac79d5f4/firebase-12.png)

##  Projetando uma página web 🖊️

[Prepare uma página web](/docs/place-to-code/#a-web-page) com `index.html`, `style.css` e `script.js`. Use a prévia do StackBlitz ou o Live Server para abrir a página por HTTP. O navegador pode bloquear módulos JavaScript se você abrir o arquivo com um clique duplo.

### Hora de programar

#### HTML

Quando você der uma olhada no arquivo `index.html`, você verá a tag `<html>` que é a raiz do arquivo HTML. Dentro da tag `<html>`, você verá a tag `<body>`. Este é o corpo principal do arquivo HTML e contém todo o conteúdo da nossa página web.

Você também encontrará linhas como:

- `<link href="style.css" rel="stylesheet" type="text/css">`, que linka seu arquivo css (`style.css`) com o HTML.
- `<script type="module" src="script.js"></script>`, no fim de `<body>`. Acrescente `type="module"` à tag que já existe para podermos importar as funções do Firebase.

Na tag `<body>`, você precisará criar duas divisões. A primeira divisão é para a página de login e a segunda é para a página de logout.

#### Divisão 1:

Crie a sua primeira divisão (`<div>`) com a classe `div_principal` e atribua o ID `div_login`.

Você também pode dar um título a sua página utilizando tags de título (`<h1>,<h2>,<h3>.....`).

Nesta divisão, você criará dois campos de entrada para um e-mail e senha utilizando a tag `<input>` com `type` definidos como `email` e `password` respectivamente. Atribua IDs a ambos os campos de entrada como `campo_de_email` e `campo_de_senha`, respectivamente.

Você também pode adicionar o atributo `placeholder` que especifica uma pequena dica que descreve o valor esperado de um campo de entrada / área de texto.

Adicione um botão com o ID `botao_entrar`. Vamos ligar esse botão à função `entrar` pelo JavaScript.

Portanto, veja como deve ficar sua primeira divisão 👇:

```html
<div class="div_principal" id="div_login">
    <h3>Faça seu Login:</h3>
    <input type="email" aria-label="E-mail" placeholder="Seu e-mail" id="campo_de_email">
    <input type="password" aria-label="Senha" placeholder="Sua senha" id="campo_de_senha">
    <button id="botao_entrar">Entrar</button>
</div>
```

#### Divisão 2:

Crie sua segunda divisão abaixo da primeira com uma classe de `div_logado` e atribua um ID de `div_usuario`.

Adicione um botão com o ID `botao_sair` e use o atributo `hidden` na segunda divisão. Assim ela começa escondida até o Firebase confirmar que há uma sessão ativa.

Portanto, veja como deve ficar sua segunda divisão 👇:

```html
<div class="div_logado" id="div_usuario" hidden>
    <h3>AEEEEEEE! Você entrou com sucesso usando o Firebase 🎉🎉🎉</h3>
    <button id="botao_sair">Sair</button>
</div>
```

Acrescente esta divisão logo após a primeira.

Portanto, aqui está como seu código HTML deve ser até agora:

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>Login com Firebase</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <div class="div_principal" id="div_login">
      <h3>Faça seu Login:</h3>
      <input type="email" id="campo_de_email" aria-label="E-mail" placeholder="Seu e-mail">
      <input type="password" id="campo_de_senha" aria-label="Senha" placeholder="Sua senha">
      <button id="botao_entrar">Entrar</button>
    </div>
    <div class="div_logado" id="div_usuario" hidden>
      <h3>AEEEEEEE! Você entrou com sucesso usando o Firebase 🎉🎉🎉</h3>
      <button id="botao_sair">Sair</button>
    </div>
    <script type="module" src="script.js"></script>
  </body>
</html>
```

#### JavaScript

Em `script.js`, importe as funções de [autenticação do Firebase](https://firebase.google.com/docs/auth/web/start). No exemplo abaixo, substitua o objeto `firebaseConfig` inteiro pelo que você guardou ao registrar o app. Mantenha as linhas extras que vieram do console.

```js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'

const firebaseConfig = {
  apiKey: 'SUA_CHAVE_WEB',
  authDomain: 'SEU_PROJETO.firebaseapp.com',
  projectId: 'SEU_PROJETO',
  appId: 'ID_DO_APP'
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
```

A função `initializeApp` conecta o app ao projeto. Já `getAuth` nos dá acesso ao serviço de autenticação. Agora acrescente o seguinte trecho ao mesmo arquivo.

```js
const login = document.getElementById('div_login')
const painel = document.getElementById('div_usuario')

onAuthStateChanged(auth, usuario => {
  login.hidden = Boolean(usuario)
  painel.hidden = !usuario
})
```

O Firebase chama `onAuthStateChanged` ao carregar a página e sempre que a sessão muda. Se houver um usuário, escondemos o formulário e mostramos o painel. Sem usuário, acontece o contrário.

O atributo `hidden` só muda o que aparece na tela. Para guardar dados privados, configure também as [regras de acesso do Firebase](https://firebase.google.com/docs/rules/basics).

##### Como entrar

Ao clicar em **Entrar**, lemos o e-mail e a senha dos campos. A função [`signInWithEmailAndPassword`](https://firebase.google.com/docs/auth/web/password-auth) verifica os dados do usuário que cadastramos no console. O bloco `finally` limpa o campo de senha mesmo se a tentativa falhar.

```js
async function entrar() {
  const email = document.getElementById('campo_de_email').value.trim()
  const senha = document.getElementById('campo_de_senha')
  try {
    await signInWithEmailAndPassword(auth, email, senha.value)
  } catch {
    alert('Não foi possível entrar. Confira seu e-mail, a senha e a conexão.')
  } finally {
    senha.value = ''
  }
}

document.getElementById('botao_entrar').addEventListener('click', entrar)
```

##### Como sair

Acrescente a função `sair` e ligue-a ao segundo botão. Quando `signOut` encerrar a sessão, o mesmo observador vai mostrar o formulário de novo.

```js
async function sair() {
  try {
    await signOut(auth)
  } catch {
    alert('Não foi possível sair. Tente novamente.')
  }
}

document.getElementById('botao_sair').addEventListener('click', sair)
```

<details>
<summary>Confira o script.js completo</summary>

```js
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js'
import {
  getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut
} from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js'

const firebaseConfig = {
  apiKey: 'SUA_CHAVE_WEB',
  authDomain: 'SEU_PROJETO.firebaseapp.com',
  projectId: 'SEU_PROJETO',
  appId: 'ID_DO_APP'
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)

const login = document.getElementById('div_login')
const painel = document.getElementById('div_usuario')

onAuthStateChanged(auth, usuario => {
  login.hidden = Boolean(usuario)
  painel.hidden = !usuario
})

async function entrar() {
  const email = document.getElementById('campo_de_email').value.trim()
  const senha = document.getElementById('campo_de_senha')
  try {
    await signInWithEmailAndPassword(auth, email, senha.value)
  } catch {
    alert('Não foi possível entrar. Confira seu e-mail, a senha e a conexão.')
  } finally {
    senha.value = ''
  }
}

document.getElementById('botao_entrar').addEventListener('click', entrar)

async function sair() {
  try {
    await signOut(auth)
  } catch {
    alert('Não foi possível sair. Tente novamente.')
  }
}

document.getElementById('botao_sair').addEventListener('click', sair)
```

</details>

Seu site deve se parecer com esse 👇

![live](https://cdn.hackclub.com/01a2b5c9-e5df-798f-bdc3-ded9a883030a/logingif1.gif)

Salve os arquivos. Experimente uma senha errada e depois a correta. Com a senha certa, o formulário deve dar lugar ao painel. Atualize a página para conferir a sessão e clique em **Sair**. O formulário voltou?

Como você pode ver, o objetivo principal desta oficina foi completado aqui. Para que sua página web fique mais legal, você pode adicionar um pouco de CSS personalizado.


#### CSS

Abra `style.css`. Vamos centralizar o formulário e dar espaço aos campos. As regras de `input` e `button` valem para os dois painéis.

```css
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #17171d;
  color: white;
  font-family: system-ui, sans-serif;
}
.div_principal, .div_logado {
  width: min(20rem, 85vw);
  text-align: center;
}
input, button {
  box-sizing: border-box;
  width: 100%;
  margin: 0.4rem 0;
  padding: 0.8rem;
  border: 0;
  border-radius: 0.4rem;
  font-size: 1rem;
}
button {
  background: #ba2243;
  color: white;
  cursor: pointer;
}
```

Você pode selecionar cores diferentes usando um [selecionador de cores](https://www.google.com/search?q=color+picker) para dar a sua página da web um visual colorido e legal.

Se você precisar de ajuda com relação às várias palavras-chave usadas no CSS, você pode consultar a [documentação CSS (em inglês)](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference). `Dica: no canto superior direito existe um selecionador de idioma`

Boaaaa 🎊! Você concluiu!!

## Uhuuuuuuuuuuuu!🎉

Você terminou o Workshop de Autenticação de Login na Web completando todas as tarefas:

- [x] Criar um projeto no Firebase.
- [x] Conectar o Firebase à sua página da Web.
- [x] Projetar uma página Web.

## ⚡ O que vem agora??

Para experimentar os recursos abaixo, importe a função correspondente de `firebase-auth.js` junto das outras, no início de `script.js`.

#### Criar conta

Neste recurso, você pode digitar um e-mail e senha de sua escolha e clicar em `criar uma conta`.

O método é [`createUserWithEmailAndPassword`](https://firebase.google.com/docs/auth/web/password-auth#create_a_password-based_account).

#### Verificação por e-mail

Neste recurso, você pode enviar um e-mail de verificação para verificar sua conta após o login.

O método é [`sendEmailVerification`](https://firebase.google.com/docs/auth/web/manage-users#send_a_user_a_verification_email).

#### Login Anônimo

Neste recurso, você pode entrar anonimamente sem digitar um e-mail ou senha.

Antes de testar, vá até **Authentication → Método de login**, ative **Anônimo** e salve.

O método é [`signInAnonymously`](https://firebase.google.com/docs/auth/web/anonymous-auth).

Ao terminar em um computador compartilhado, clique em **Sair** e confira se voltou ao formulário.
