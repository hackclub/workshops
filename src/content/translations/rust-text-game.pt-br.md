---
title: "Aventura de Texto com Rust"
description: "Construa uma aventura de texto como seu primeiro programa em Rust"
lang: "pt-BR"
source: "https://workshops.hackclub.com/rust_text_game/pt-br/"
authors:
  - { name: "panos", github: "panos" }
  - { name: "cfanoulis", github: "cfanoulis" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

A programação em Rust te intriga, porém você não tem ideia de onde começar?

Então, nesse caso, esse workshop é para você! Não importa se você é um iniciante ou já está familiarizado com o Rust - Todo o processo será escrito com o máximo de detalhes possíveis, e eu me certifiquei de incluir muitos recursos adicionais durante todo o workshop!

**Nota:** Este workshop foi elaborado com todos os tipos de níveis de habilidade em mente e pode levar de 30 minutos a uma hora e meia, dependendo do nível de familiaridade com Rust.

- Se você está familiarizado com programação, sinta-se à vontade para passar rápido pela primeira parte da _Parte 3_.
- Se você também estiver familiarizado com o básico do Rust e com a criação de um novo projeto em Rust, pule para a _Parte 4_.
- Se você for trabalhar com outras pessoas neste workshop, certifique-se de que esteja familiarizado com o nível de habilidade delas. Esta oficina explica tudo o que está sendo feito com detalhes para acomodar a todos.

## Demo

Você pode ver uma demonstração de um exemplo que preparamos no [asciinema.org](https://asciinema.org/a/8ZB2tvI4NlNkCpKdkY7Wrn8KC).

O código completo pode ser visto [no GitHub](https://github.com/hackropolis/stickerquest).

## Parte 1: Configuração 🔰

### Preparando seu projeto

[Instale o Rust com o rustup](https://rustup.rs/). Abra um novo terminal e digite `rustc --version` e `cargo --version`. Quando os dois comandos mostrarem uma versão, crie o projeto e entre na pasta dele.

```sh
cargo new app-texto-rust
cd app-texto-rust
```

## Parte 2: Estrutura de arquivos e o gerenciador de pacotes Cargo 🏗

Seu projeto no Rust, no mínimo, deve ter este aspecto:

```
Cargo.toml
src/
  main.rs
```

[**Cargo**](https://doc.rust-lang.org/cargo/) é o [gestor de pacotes](https://pt.wikipedia.org/wiki/Sistema_gestor_de_pacotes) que é usado entre a grande maioria dos desenvolvedores do Rust (também conhecida como "Rustaceanos"). É uma ferramenta conveniente que lida com muitas coisas, incluindo, mas não se limitando às seguintes:

- **Compilar o código**. O Cargo chama o compilador `rustc` para transformar o código em um programa executável.

- **Instalar bibliotecas de software (crates) e dependências**: O software depende de outras bibliotecas de software. O Cargo permite que você baixe bibliotecas de software que você encontrou na internet para seus projetos. Por exemplo, o Hack Clubber [@anirudhb](https://github.com/anirudhb) usou a biblioteca [Serenity](https://crates.io/crates/serenity) para interagir com o Discord de uma maneira muito mais fácil.

- **Distribuir seus programas**: Compartilhar é cuidar! O **Cargo** também pode ajudá-lo a publicar seu código no [crates.io](https://crates.io) junto com alguns detalhes adicionais que explicarei daqui a pouco. É particularmente útil em situações em que você deseja ser creditado por seu trabalho ou se você quiser usar [versões](https://pt.wikipedia.org/wiki/Versionamento_de_software). Todos estes detalhes estão incluídos no arquivo `Cargo.toml`, que explicarei em pouco tempo.

### Parte 2.1: O Manifesto (Cargo.toml)

O arquivo `Cargo.toml` é o manifesto do seu projeto, que descreve seu projeto e suas dependências. Eis como seria um exemplo do arquivo `Cargo.toml`:

`Cargo.toml`:

```toml
[package]
name = "app-texto-rust"
version = "0.1.0"
edition = "2024"

[dependencies]
```

- `name` define como seu programa é chamado.
- `version` define a versão de seu programa. É particularmente útil se você quiser emitir atualizações para as pessoas que estão utilizando seu programa!
- `edition` indica a edição da linguagem usada pelo projeto. Mantenha a que o Cargo gerou.
- A seção `[dependencies]` lista os pacotes externos. Neste projeto, só usaremos a biblioteca padrão e podemos deixar a seção vazia.

Há também alguns items adicionais como _tables_ e _keys_ que você deve dar uma olhada, tais como `license` ou `[[bin]]`. Você pode ler mais sobre o manifesto aqui: [https://doc.rust-lang.org/cargo/reference/manifest.html](https://doc.rust-lang.org/cargo/reference/manifest.html)

## Parte 3: Começando com o Rust 💫

Viva! Agora que a burocracia está fora do caminho, podemos finalmente chegar à parte divertida: Escrever código!

Para começar, vamos começar com algo simples para nos aconchegar escrevendo um programa ["Olá, Mundo!"](https://pt.wikipedia.org/wiki/Programa_Ol%C3%A1_Mundo).

Se você está familiarizado com o essencial da programação e do Rust, sinta-se à vontade para pular esta seção.

- Abra o arquivo `src/main.rs`. Você verá o seguinte (ou algo semelhante):

```rust
fn main() {
  println!("Hello World!");
}
```

Vamos fazer um rápido resumo do que está acontecendo aqui:

- `fn main()` define uma nova "função" chamada **_main()_**.

Esta é uma função muito importante! Quando os programas são executados, eles geralmente fazem o que a função main() lhes diz para fazer.

- `println!` é uma macro que exibe uma linha de texto no terminal.

Essa operação é chamada de "imprimir" porque executar um programa nem sempre envolvia telas - ao invés disso, impressoras reais estavam envolvidas!

- _Ponto-e-vírgula_ significa que a instrução termina aí. Eles estão lá para dar ordem e coerência ao nosso código.

Experimente imprimir duas mensagens, uma em cada linha.

`src/main.rs`:

```rust
fn main() {
  println!("Olá, Mundo");
  println!("Está um dia lindo lá fora!");
}
```

Repare no que muda ao executar esse exemplo.

- Os espaços não importam. (Mas eles fazem tudo parecer muito mais agradável, não é mesmo?)

- Usar ponto-e-vírgula é como dividir as instruções que você está dando ao computador.

---

No terminal, dentro de `app-texto-rust`, execute o comando abaixo. O Cargo compila e executa o programa. Você deve ver as duas mensagens, uma em cada linha.

```sh
cargo run
```

## Parte 4: Escrevendo o jogo ✍

Muito bem, nosso objetivo é escrever um programa que essencialmente narrará uma história ao jogador, dando-lhe instruções específicas. O jogador será capaz de afetar o curso da história com as decisões que ele entrará no programa.

Vamos começar!

### Parte 4.1: Criando um pouco de texto

Volte ao primeiro exemplo em `src/main.rs`.

```rust
fn main() {
  println!("Hello World!");
}
```

Porém, `Hello World!` não se parece como algo que se veria em um jogo, certo? Então, vamos mudar isso. Mude o texto dentro das citações para algo mais apropriado. Vamos mudá-lo para `Olá corajoso explorador! Quer embarcar em uma aventura?`.

Salve e execute `cargo run` novamente. A pergunta já deve aparecer no terminal.

### Parte 4.2: Entrada do usuário

Um jogo precisa dar a possibilidade de interagir com ele e modificar a aventura.

Assim, vamos escrever uma nova função que aceitará ler a resposta do jogador e reagir de acordo.

Para simplificar, qualquer palavra que comece com “s” ou “S” vale como “sim”. Isso inclui até “sanduíche”! Qualquer outra resposta vale como “não”. Em `src/main.rs`, adicione este trecho **antes** de `fn main()`. Mantenha a pergunta dentro de `main`.

`src/main.rs`:

```rust
use std::io;

fn prompt() -> bool {
  let mut entrada = String::new();
  io::stdin().read_line(&mut entrada).unwrap();

  return entrada.to_ascii_lowercase().starts_with("s");
}
```

Eu sei que isto é bastante para absorver, mas não se preocupe! Vamos passar pelo que está acontecendo aqui mais uma vez, linha por linha:

- `use std::io;`

  Aqui, `std` é a biblioteca padrão do Rust. Importamos o módulo `io` para poder ler o que o jogador digitar no terminal.

- `fn prompt() -> bool {`

  O tipo de retorno `bool` indica que `prompt` devolve `true` ou `false`. Vamos usar esse valor para escolher o próximo passo da história.

- `let mut entrada = String::new();`

  `String::new()` cria uma string vazia. A palavra `mut` permite alterar o conteúdo de `entrada` quando o jogador digitar uma resposta.

- `io::stdin().read_line(&mut entrada).unwrap();`

  `read_line` lê o que o jogador digita até apertar Enter. Com `&mut entrada`, passamos uma referência mutável para que o método grave a resposta diretamente na string que acabamos de criar. Se a leitura falhar, `unwrap()` interrompe o programa e mostra o erro.

- `return entrada.to_ascii_lowercase().starts_with("s");`

  E finalmente, verificamos se a `entrada` com todas as letras minúsculas começa com `s`. Se isso acontecer, significa que a entrada foi sim (ou similar), e retorna `true` (verdadeiro). Se não, é seguro assumir que o jogador respondeu negativamente. Portanto, devolvemos o valor `false` (falso).

### Parte 4.3: Verificando a resposta!

Dentro de `main`, logo depois do `println!` que faz a pergunta, leia a resposta do jogador.

```rust
let resposta = prompt();
```

A variável `resposta` guarda o valor booleano devolvido pela função `prompt`.

Acrescente esta condição logo depois da chamada a `prompt`.

```rust
// Se a resposta do jogador for sim, imprima a mensagem
if resposta {
  println!("Êêê! Suas aspirações irão trazer coisas boas em sua vida.");
// caso contrário, se a resposta for não (ou qualquer outra coisa!)
// imprima uma mensagem diferente, menos amigável
} else {
  println!("Nãão, acho que deu ruim!");
}
```

Agora você pode criar um jogo adicionando, de forma semelhante, mais prompts, depois utilizando-os nos blocos `if... else` do prompt anterior e conectá-los.

### Parte 4.4: Módulos do Rust

Uau... já são muitas linhas escritas. Se acrescentássemos somente mais uma, isso já ficaria muito confuso! Já que estamos prestes a escrever muitas linhas diferentes que aparecerão dependendo das escolhas que o jogador fizer, pode valer a pena dividir nosso jogo em arquivos diferentes, em vez de apenas colocar tudo no `src/main.rs`!

Crie o arquivo `src/prompts.rs` na mesma pasta de `src/main.rs`. Confira onde fica cada arquivo.

```
Cargo.toml
src/
  main.rs
  prompts.rs
```

Mova `use std::io;` e a função `prompt` para `src/prompts.rs`. Nesse arquivo, crie uma função pública chamada `intro` com a pergunta e a decisão que antes estavam em `main`. Confira o arquivo completo.

`src/prompts.rs`:

```rust
use std::io;

fn prompt() -> bool {
  let mut entrada = String::new();
  io::stdin().read_line(&mut entrada).unwrap();

  return entrada.to_ascii_lowercase().starts_with("s");
}

pub fn intro() {
  println!("Olá, corajoso explorador! Quer embarcar em uma aventura?");
  let resposta = prompt();
  // Se a resposta do jogador for sim, imprima a mensagem
  if resposta {
    println!("Êêê! Suas aspirações irão trazer coisas boas em sua vida.");
  // caso contrário, se a resposta for não (ou qualquer outra coisa!)
  // imprima uma mensagem diferente, menos amigável
  } else {
    println!("Nãão, acho que deu ruim!");
  }
}
```

O modificador `pub` permite que `main` chame `intro`. Já `prompt` só é usada dentro de `prompts`, então pode continuar privada.

Substitua todo o conteúdo de `src/main.rs` por este trecho. A declaração `mod prompts;` faz o compilador procurar o módulo em `src/prompts.rs`.

`src/main.rs`:

```rust
mod prompts;

fn main() {
  prompts::intro();
}
```

Salve os dois arquivos, rode `cargo run` e teste tanto “sim” quanto “não”.

### Parte 4.5: Escrevendo um jogo completo

Agora mantenha `src/main.rs` como está e substitua `src/prompts.rs` pelo exemplo abaixo. Veja como cada resposta leva a um desfecho ou à próxima pergunta.

`src/main.rs`:

```rust
mod prompts;

fn main() {
  prompts::intro();
}
```

`src/prompts.rs`:

```rust
use std::io;

// retorna um bool, aceitando texto como entrada
fn prompt() -> bool {
  let mut entrada = String::new();
  io::stdin().read_line(&mut entrada).unwrap();
  return entrada.to_ascii_lowercase().starts_with("s");
}

// primeiro prompt
pub fn intro() {
  println!("Alguém está te ligando, você atende?");

  // se prompt() retorna true (verdadeiro), é suficiente para o rust continuar!
  // algumas outras expressões que também são verdadeiras são 2 == 2,
  // 1 > 0, ou apenas a palavra true.
  if prompt() {
    telefone_atendido();
  } else {
    println!("Você desligou o celular. Você não descobriu do que se tratava. Quem sabe um dia você descubra...");
  }
}

// segundo prompt
pub fn telefone_atendido() {
  println!("Você ouve uma voz do outro lado da linha: 'Já faz muito tempo, vamos nos encontrar?'");
  println!("Sua voz parece vagamente familiar, e ela soa um pouco angustiada. Você aceita?");

  if prompt() {
    desafio_aceito();
  }
  else {
    println!("Você desligou o celular. Você não descobriu do que se tratava. Quem sabe um dia você descubra..");
    println!("VOCÊ GANHOU! Continua...");
  }
}

// terceiro prompt
pub fn desafio_aceito() {
  println!("Você se encontra com um velho amigo e ele lhe entrega uma bolsa cheia de dinheiro");
  println!("Seu amigo diz: 'Pegue a bolsa, não faça perguntas.");
  println!("Parabéns! Você agora é rico e já cobriu o suficiente suas necessidades materiais, mas será que isso representa a verdadeira felicidade? Você pode ter ganho o jogo, mas não ganhou na vida.");
  println!("GAME OVER!");
}
```

Execute `cargo run` na pasta que contém `Cargo.toml`. Teste três caminhos. Recuse a chamada, atenda e recuse o convite ou aceite os dois. Qual função imprime cada final?

Não apenas enganamos o jogador tomando as decisões mais óbvias, e depois jogando esta bomba nuclear moral na cara dele, mas também podemos preparar o terreno para uma sequência, caso eles decidam que receber muito dinheiro de graça é _muito bom para ser verdade!_

Além dos comentários no próprio código, há alguns detalhes importantes a serem observados:

- Neste exemplo, temos duas respostas possíveis, portanto, a história segue sempre dois caminhos totalmente diferentes. A maioria dos videogames acaba dando ao jogador a ilusão de escolha, fazendo-o passar por consequências de curto prazo e depois distorcendo a história de tal forma que tudo funciona da mesma maneira ou de uma maneira ligeiramente diferente, e eles acabam dando-lhe um final diferente. Títulos aclamados pela crítica, como **The Last of Us**, **The Witcher**, **Night in the Woods**, **Mass Effect** ou **Assassin's Creed** fazem isso.
- No entanto, ainda assim, acabamos dando ao jogador um diálogo diferente a cada vez. Em nosso caso, é que quase todas as decisões erradas expulsam o jogador do jogo.
- Você pode querer lidar com todas as cláusulas `if... else` e a lógica do jogo em uma função, em vez de lidar com a lógica por todo o lado. No entanto, acreditamos que a maneira como escrevemos deixa espaço para mais flexibilidade.
- Também movemos todas as respostas corretas para sua própria função, para manter nosso código mais claro

Parabéns! Você acaba de escrever seu primeiro jogo em Rust. 🎉

![GIF de um personagem de cinema dizendo "Bem-vindo ao clube!" dentro de um clube, do filme "Scott Pilgrim vs. O Mundo"](https://cdn.hackclub.com/01a2b495-1e79-7809-880f-5721618f1224/welcome)

### Parte 5: Ideias! 💡

Aqui estão um monte de ideias que o ajudarão a dar um passo além:

- Você pode fazer um jogo de dados onde o jogador pode lançar um dado se eles entrarem com a palavra "lançar"?
- Você pode incluir mais opções em seu jogo para que o jogador possa escolher? (**Dica**: Booleanos aceitam apenas dois valores. Poderia retornar outro tipo de valor que lhe permita inserir mais respostas, e depois avaliar a resposta no próprio prompt?)
- Você pode fazer um jogo em que seu programa tenha um número aleatório, o jogador tenta adivinhá-lo e se ele acertar, o jogo parabeniza o jogador? (**Dica:** Em vez de um booleano, a função `prompt()` deve retornar um número em vez disso)
- Você pode fazer um jogo baseado na sorte, onde você escolhe tamanhos de dados e tem que lançar um número mais alto do que o computador?
- E se você pudesse construir jogos completos **_com gráficos_**?

Aqui estão algumas dicas (em inglês):

- [The Rust Programming Language - Data Types](https://doc.rust-lang.org/book/ch03-02-data-types.html)
- [The Rust Programming Language - Patterns and Matching](https://doc.rust-lang.org/book/ch18-00-patterns.html)
- [Are we game yet?](https://arewegameyet.rs)

Você também pode conferir [o código-fonte](https://github.com/hackropolis/stickerquest) deste workshop caso você fique preso.

### Parte 6: Leitura adicional 📖

- [The Rust Programming Language - an in-depth guide to Rust. Este workshop foi inspirado no Capítulo 2 do livro](https://doc.rust-lang.org/book)
- [Rust By Example - Para aqueles que preferem exemplos de código em vez de páginas de documentação](https://doc.rust-lang.org/stable/rust-by-example/)
- [Rust's learning resources page - incluindo guias para cursos avançados sobre outros tópicos](https://www.rust-lang.org/learn)

Agora que você terminou de construir este maravilhoso projeto, compartilhe sua bela criação com outras pessoas! Lembre-se, é só mandar a URL do seu projeto!
