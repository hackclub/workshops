---
title: "App do Tempo"
description: "Crie um app para checar o tempo com HTML, CSS e JavaScript"
lang: "pt-BR"
source: "https://workshops.hackclub.com/weather_app/pt-br/"
authors:
  - { name: "gautamjajoo", github: "gautamjajoo" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

Você é um iniciante em JavaScript e não sabe por onde começar? Se sim, você está no lugar certo! Ser um iniciante na programação e ter que aprender os fundamentos pode ser muito doloroso - mas a melhor maneira de aprender é construindo projetos simples e divertidos! Neste workshop, você vai construir um aplicativo que usa APIs da web para obter o clima de qualquer cidade.

Aqui está como ficará a versão final:

![app final](https://cdn.hackclub.com/01a2b5ca-dbad-7cfd-95e9-c13f74f3a2e9/final.PNG)

Ao final deste workshop, você terá aprendido como usar as APIs da web, e você poderá expandi-las ainda mais criativamente em projetos futuros. Você também aprenderá alguns fundamentos do JavaScript, bem como alguns bons truques de CSS para fazer belos designs.

## 1. Pré-requisitos

Conhecimento básico de HTML, CSS e Javascript/JSON.

Se você não conhece nenhum dos conceitos acima, não se preocupe! Este workshop irá guiá-lo através desses conceitos.

## 2. Montagem do projeto

[Prepare uma página web](/docs/place-to-code/#a-web-page) no seu computador com `index.html`, `style.css` e `script.js`. Use o Live Server para testar o projeto localmente.

## 3. Criando o esqueleto do app

Vamos começar adicionando um pouco de código ao arquivo `index.html`. As linhas básicas já estão adicionadas no arquivo.

Na linha 1, temos `<!DOCTYPE html>`. Isto declara que este arquivo é um arquivo `HTML`. Se dermos uma olhada na tag `<html>`, encontraremos uma tag `<body>`. É lá que vamos escrever o código.
Se você der uma olhada na tag `<head>` em seu `HTML`, você encontrará a linha de código:

```html
<link href="style.css" rel="stylesheet" type="text/css" />
```

Isto significa que seu arquivo HTML está vinculado ao seu arquivo CSS e se você olhar para a tag `<body>` você encontrará

```html
<script src="script.js"></script>
```

Isto significa que seu arquivo HTML está vinculado ao seu JavaScript.

Vamos iniciar o projeto alterando o título do projeto. Depois de mudar o título, o arquivo HTML terá um aspecto semelhante a este:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>App do Tempo</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <script src="script.js"></script>
  </body>
</html>
```

Vamos mostrar a data e a hora com o próprio JavaScript. Agora é hora de montar o cartão.

Dentro de nosso `<body>` adicionaremos um `<div>` com classe `container` para nosso cartão principal, já para o conteúdo dentro do cartão adicionaremos outro `<div>` com classe de `conteudo`.

```html
<div class="container">
  <div class="conteudo"></div>
</div>
```

Certifique-se de fechar as tags `</div>` que foram declaradas acima.

Em seguida, adicione um título ao nosso aplicativo utilizando `<h1>` dentro do conteúdo.

```html
<h1>APP DO TEMPO</h1>
```

Para inserir a cidade do usuário, utilizamos a tag `input` e a declaramos com classe equivalente a `input` e `id` como `input`.

`class` é utilizado para passar informações no `CSS` e o `id` é utilizado para o `JavaScript`.

Além disso, adicione um `placeholder` que orienta o usuário sobre o valor esperado na entrada.

```html
<input id="input" class="input" placeholder="Digite o Nome da Cidade" />
```

Na linha seguinte, feche o `<div>` do `conteudo`:

```html
<div class="conteudo">
  <h1>APP DO TEMPO</h1>
  <input id="input" class="input" placeholder="Digite o Nome da Cidade" />
</div>
```

Depois do conteúdo, acrescentaremos um `<div>` com classe `tempo-principal` para exibir os detalhes do tempo.

```html
<div class="tempo-principal"></div>
```

Dentro desse div utilizaremos `<p>` para cada detalhe que exibimos. Atribuiremos um `id` a cada detalhe do tempo que exibirmos. Portanto, declaramos os detalhes meteorológicos da seguinte maneira:

```html
<div class="tempo-principal">
  <p id="data">Data</p>
  <p id="cidade">Cidade</p>
  <p id="temp">Temperatura</p>
  <p id="min-max">Temperatura mínima e máxima</p>
  <p id="tipo-tempo">Ensolarado</p>
</div>
```

Além disso, acrescente uma `classe` com o valor `temp` à tag `<p>` que declara a temperatura porque desejamos exibir a temperatura da cidade com fonte maior do que os outros detalhes.

```html
<div class="tempo-principal">
  <p id="data">Data</p>
  <p id="cidade">Cidade</p>
  <p class="temp" id="temp">Temperatura</p>
  <p id="min-max">Temperatura mínima e máxima</p>
  <p id="tipo-tempo">Ensolarado</p>
</div>
```

Certifique-se de fechar todas as tags `</div>` que foram declaradas inicialmente.

Nosso código `HTML` está pronto e agora podemos passar para a parte do `CSS`. No final, o código `HTML` terá este aspecto:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>App do Tempo</title>
    <link href="style.css" rel="stylesheet" type="text/css" />
  </head>
  <body>
    <div class="container">
      <div class="conteudo">
        <h1>APP DO TEMPO</h1>
        <input id="input" class="input" placeholder="Digite o Nome da Cidade" />
      </div>
      <div class="tempo-principal">
        <p id="data">Data</p>
        <p id="cidade">Cidade</p>
        <p class="temp" id="temp">Temperatura</p>
        <p id="min-max">Temperatura mínima e máxima</p>
        <p id="tipo-tempo">Ensolarado</p>
      </div>
    </div>
    <script src="script.js"></script>
  </body>
</html>
```

## 4. Melhorando o esqueleto do projeto usando CSS

Iniciaremos o código `CSS` adicionando estilo ao `<body>`.

Começaremos adicionando uma `background-color` (cor de fundo) ao nosso site. Com o CSS, as cores podem ser especificadas de diferentes maneiras e uma das maneiras é utilizando o valor `hexadecimal`. Neste aplicativo estaremos utilizando o valor `hexadecimal`, ou seja, `#dfe7ee` que faz com que a cor de fundo seja cinza azulado.

Se você quiser personalizar a cor, você pode utilizar o [HTML Color Picker](https://www.w3schools.com/colors/colors_picker.asp) da W3School para obter o valor `hexadecimal` da cor que você quiser.

Definiremos o valor do display como `flex` porque o `flex` permite alinhar perfeitamente seus itens ao centro sem utilizar flutuação ou posicionamento.
Além disso, adicionaremos `font-size` (tamanho de fonte), `line-height` (altura da linha) e `font-family` (família da fonte) para estilizar o texto dentro de nosso body.

Navegue até o arquivo `style.css` no seu projeto e adicione:

```css
body {
  background-color: #dfe7ee;
  line-height: 1.5;
  font-size: 125%;
  display: flex;
  font-family: sans-serif;
}
```

Agora vamos começar a fazer o cartão. Como mencionado anteriormente no projeto, atribuímos uma `background-color` ao nosso container.
Em seguida, utilizaremos o `padding` (preenchimento) para gerar espaço em torno de nosso elemento dentro das bordas definidas. Da mesma forma, adicionamos `margin` (margem) para criar espaço ao redor dos elementos, mas fora das bordas definidas. Estas propriedades nos ajudam a posicionar o cartão em nossa página web. Padding é o espaço entre o conteúdo e a borda, enquanto que margin é o espaço fora da borda.

Em seguida, adicionaremos uma sombra atrás do cartão para dar-lhe um efeito de destaque. Para isso, estaremos utilizando a função `drop-shadow()` que aplica um efeito de sombra projetada ao cartão que criamos.

Para maiores informações sobre o `webkit-filter` consulte o [Mozilla Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/filter-function/drop-shadow)

```css
.container {
  background-color: #fff;
  padding: 0 4.5em 7em;
  margin: 1em auto 0 auto;
  -webkit-filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
  filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
}
```

Em seguida, acrescentaremos algumas propriedades ao nosso cabeçalho, acrescentando o seguinte código:

```css
h1 {
  border-bottom: 4px solid deepskyblue;
  padding-bottom: 0.25em;
  margin-bottom: 1em;
  text-align: center;
}
```

Até agora, estilizamos quase todos os elementos e só precisamos estilizar a caixa de texto e os detalhes que desejamos exibir.

Para a caixa de texto, adicionamos o seguinte código:

```css
.input {
  border: none;
  outline: none;
  font-size: 1.4rem;
  text-align: center;
  font-weight: bold;
  display: flex;
  margin-left: auto;
  margin-right: auto;
}
```

Vamos definir `border` (borda) e `outline` (contorno) com o valor `none` que vai deletar a linha exibida ao redor da caixa de texto.

E para os detalhes do tempo, vamos utilizar esse código:

```css
.tempo-principal {
  display: none;
  line-height: 2.2rem;
  height: 30vh;
  text-align: center;
  color: #23313e;
  font-weight: bold;
}

.temp {
  margin: 25px;
  font-size: 40pt;
}

#tipo-tempo {
  text-transform: capitalize;
}
```

Aqui utilizaremos `display: none` porque desejamos esconder tudo antes de qualquer texto. De resto, todos os elementos são propriedades básicas do `CSS`.

Nosso arquivo CSS deve ficar assim:

```css
body {
  background-color: #dfe7ee;
  line-height: 1.5;
  font-size: 125%;
  display: flex;
  font-family: sans-serif;
}

/*---------------------------------------CARTÃO------------------------------------------*/

.container {
  background-color: #fff;
  padding: 0 4.5em 7em;
  margin: 1em auto 0 auto;
  -webkit-filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
  filter: drop-shadow(0 1em 1em rgba(0, 0, 0, 0.1));
}

/* ------------------------------------------------------------------------------------------*/

h1 {
  border-bottom: 4px solid deepskyblue;
  padding-bottom: 0.25em;
  margin-bottom: 1em;
  text-align: center;
}

/*-----------------------------------CAIXA DE TEXTO---------------------------------------*/

.input {
  border: none;
  outline: none;
  font-size: 1.4rem;
  text-align: center;
  font-weight: bold;
  display: flex;
  margin-left: auto;
  margin-right: auto;
}

/*------------------------------------DETALHES----------------------------------------- */

.tempo-principal {
  display: none;
  line-height: 2.2rem;
  height: 30vh;
  text-align: center;
  color: #23313e;
  font-weight: bold;
}

.temp {
  margin: 25px;
  font-size: 40pt;
}

#tipo-tempo {
  text-transform: capitalize;
}
```

## 5. Adicionando JS e aprendendo como trabalhar com APIs

### O que são APIs e como funcionam?

API significa Application Programming Interface (Interface de Programação de Aplicações). Uma API é um mensageiro que entrega seu pedido ao provedor do qual você está solicitando e depois entrega a resposta de volta para você. Em termos leigos, uma API é como um garçom em um restaurante onde você é o cliente e o chef é o provedor. Você encomenda a comida ao garçom e o garçom informa ao chef e depois serve a comida de volta ao cliente.

Os desenvolvedores usam as APIs para tornar seus trabalhos mais eficientes reutilizando o código e apenas mudando a parte que é relevante para o processo que eles querem melhorar.

Para este projeto, estaremos usando uma API de tempo, a [OpenWeather](https://openweathermap.org/api).

Crie uma conta na OpenWeather e localize a chave na seção [API keys](https://home.openweathermap.org/api_keys). Vamos usar a [API de geocodificação](https://openweathermap.org/api/geocoding-api) para converter o nome da cidade em latitude e longitude. Com essas coordenadas, pediremos as [condições atuais](https://openweathermap.org/api/current).

**Use sua chave só no teste local.** Digite a chave quando a página pedir. Ela fica visível para quem inspecionar as requisições no navegador. Não cole a chave no código, em capturas de tela ou no repositório. Para publicar um app que use a sua chave, faça as consultas em um servidor e guarde a chave lá.

### Como detectar a tecla Enter

Em `script.js`, selecione o campo e o cartão. Quando alguém digitar uma cidade e apertar Enter, vamos buscar os dados. Enquanto esperamos a resposta, desativamos o campo e escondemos a previsão anterior.

```js
const entrada = document.getElementById('input')
const painel = document.querySelector('.tempo-principal')
const chave = prompt('Cole sua chave da OpenWeather para este teste')?.trim()

entrada.addEventListener('keydown', async evento => {
  if (evento.key !== 'Enter' || !entrada.value.trim()) return
  if (!chave) {
    alert('Atualize a página e informe a chave.')
    return
  }
  painel.style.display = 'none'
  entrada.disabled = true
  try {
    const detalhes = await getTempo(entrada.value.trim())
    mostrarTempo(detalhes)
    painel.style.display = 'block'
  } catch (erro) {
    alert(erro.message)
  } finally {
    entrada.disabled = false
    entrada.focus()
  }
})
```

O `await` espera uma operação assíncrona terminar. Se algo der errado, `catch` mostra a mensagem de erro. O bloco `finally` libera o campo para outra busca, mesmo depois de um erro.

### Como buscar os dados

As duas consultas usam `fetch`. Vamos criar uma função que monta a URL, verifica a resposta e lê o JSON. O `URLSearchParams` cuida de espaços e acentos em nomes como “São Paulo”.

```js
async function consultar(caminho, parametros) {
  const busca = new URLSearchParams({ ...parametros, appid: chave })
  const resposta = await fetch(`https://api.openweathermap.org/${caminho}?${busca}`)
  if (resposta.status === 401) throw new Error('Confira se a chave está ativa.')
  if (!resposta.ok) throw new Error('Não foi possível consultar o tempo. Tente de novo mais tarde.')
  return resposta.json()
}

async function getTempo(cidade) {
  const locais = await consultar('geo/1.0/direct', { q: cidade, limit: 1 })
  if (!locais.length) throw new Error('Cidade não encontrada. Confira o nome.')
  const { lat, lon } = locais[0]
  return consultar('data/2.5/weather', { lat, lon, units: 'metric', lang: 'pt_br' })
}
```

`limit: 1` pede o primeiro local encontrado. Se a lista vier vazia, avisamos que a cidade não foi encontrada. A segunda consulta usa as coordenadas desse local. Com `units: 'metric'` recebemos a temperatura em graus Celsius e com `lang: 'pt_br'` pedimos a descrição em português.

### Como exibir a resposta

Antes de preencher o cartão, vamos conferir o que a API devolveu.

```js
function mostrarTempo(detalhes) {
  // Vamos pegar os valores recebidos da API e usar nessa função.
  console.log(detalhes);
}
```

Salve o arquivo, atualize a página, informe sua chave e procure por Curitiba. Abra a aba **Console** nas ferramentas de desenvolvedor. Você deve ver um objeto com campos como os deste exemplo.

```json
{
  "name": "Curitiba",
  "sys": { "country": "BR" },
  "dt": 1735689600,
  "main": { "temp": 27.08, "temp_min": 27, "temp_max": 27.22 },
  "weather": [{ "description": "nublado" }]
}
```

Substitua a função `mostrarTempo` pela versão abaixo. A API informa a data da medição em segundos. Multiplicamos por 1.000 porque `Date` usa milissegundos. O horário aparece no fuso do seu dispositivo.

```js
function mostrarTempo(detalhes) {
  const data = new Date(detalhes.dt * 1000)
  document.getElementById('data').textContent = data.toLocaleString('pt-BR')
  document.getElementById('cidade').textContent = `${detalhes.name}, ${detalhes.sys.country}`
  const { temp, temp_min, temp_max } = detalhes.main
  document.getElementById('temp').textContent = `${Math.round(temp)} °C`
  document.getElementById('min-max').textContent =
    `Mínima de ${Math.round(temp_min)} °C e máxima de ${Math.round(temp_max)} °C`
  document.getElementById('tipo-tempo').textContent = detalhes.weather[0].description
}
```

Como estamos utilizando `JSON` para acessar os detalhes, o formato para obter os detalhes é algo como este `detalhes.propriedade`, onde `detalhes` é nosso objeto `JSON` e `propriedade` pode ser qualquer elemento desse objeto. Para escolher a `propriedade` correta, temos que ver o registro do console dos detalhes que recebemos da API.
A propriedade `textContent` mostra os valores como texto.

Para arredondar a temperatura, estamos utilizando a função `Math.round()`.

O código JS deve ficar parecido com isto:

```js
const entrada = document.getElementById('input')
const painel = document.querySelector('.tempo-principal')
const chave = prompt('Cole sua chave da OpenWeather para este teste')?.trim()

entrada.addEventListener('keydown', async evento => {
  if (evento.key !== 'Enter' || !entrada.value.trim()) return
  if (!chave) {
    alert('Atualize a página e informe a chave.')
    return
  }
  painel.style.display = 'none'
  entrada.disabled = true
  try {
    const detalhes = await getTempo(entrada.value.trim())
    mostrarTempo(detalhes)
    painel.style.display = 'block'
  } catch (erro) {
    alert(erro.message)
  } finally {
    entrada.disabled = false
    entrada.focus()
  }
})

async function consultar(caminho, parametros) {
  const busca = new URLSearchParams({ ...parametros, appid: chave })
  const resposta = await fetch(`https://api.openweathermap.org/${caminho}?${busca}`)
  if (resposta.status === 401) throw new Error('Confira se a chave está ativa.')
  if (!resposta.ok) throw new Error('Não foi possível consultar o tempo. Tente de novo mais tarde.')
  return resposta.json()
}

async function getTempo(cidade) {
  const locais = await consultar('geo/1.0/direct', { q: cidade, limit: 1 })
  if (!locais.length) throw new Error('Cidade não encontrada. Confira o nome.')
  const { lat, lon } = locais[0]
  return consultar('data/2.5/weather', { lat, lon, units: 'metric', lang: 'pt_br' })
}

function mostrarTempo(detalhes) {
  const data = new Date(detalhes.dt * 1000)
  document.getElementById('data').textContent = data.toLocaleString('pt-BR')
  document.getElementById('cidade').textContent = `${detalhes.name}, ${detalhes.sys.country}`
  const { temp, temp_min, temp_max } = detalhes.main
  document.getElementById('temp').textContent = `${Math.round(temp)} °C`
  document.getElementById('min-max').textContent =
    `Mínima de ${Math.round(temp_min)} °C e máxima de ${Math.round(temp_max)} °C`
  document.getElementById('tipo-tempo').textContent = detalhes.weather[0].description
}
```

Uhuuu! Terminamos de programar nosso aplicativo meteorológico e ele está pronto para ser usado.

Teste uma cidade válida e depois uma sequência de letras inventada. A segunda busca deve mostrar um aviso e esconder o resultado anterior.

![app](https://cdn.hackclub.com/01a2b5ca-ef65-7b76-9157-ecc91f1ffd37/run.gif)

## 6. Hackeando

Aqui estão algumas coisas que você deve considerar para melhorar seu conhecimento das APIs e fazer algumas mudanças neste projeto também.

- Você poderia adicionar diferentes imagens / [ícones](https://erikflowers.github.io/weather-icons/) dependendo do tipo de clima (ensolarado, chuvoso, etc.). A própria [API](https://openweathermap.org/weather-conditions#Icon-list) fornece a você as informações sobre a exibição dos ícones.

- Tente fazer outro cartão além do cartão meteorológico onde você pode exibir o mapa da cidade informada. (Você conhecerá as novas APIs de Mapas)

- Use `console.log(detalhes)` dentro de `mostrarTempo` para localizar os campos de umidade e pressão. Depois, inclua os dois no cartão.

- Adicione uma `seta para a direita` dos [ícones do font-awesome](https://fontawesome.com/v4.7.0/icons/) que quando clicada mostra os detalhes em vez de pressionar `Enter`. (Algumas práticas básicas de JS)

## Ideias

1. Mostre outros detalhes da API, como umidade, pressão, etc.

2. Adicione ícones baseados no tipo de clima do local.

Por último, mas não menos importante, seja o mais criativo e dinâmico quanto possível. Isto é apenas um começo e tenho certeza de que após este workshop você criará projetos impressionantes.

![yayy](https://cdn.hackclub.com/019c258a-f5ab-723d-8ace-8772fbc1b167/0yay.gif)

Mostre o resultado a um colega sem expor a chave. Se compartilhar o código, cada pessoa pode usar sua própria chave no teste local.
