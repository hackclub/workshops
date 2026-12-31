---
title: "Jogo da Velha"
description: "Crie o clássico jogo da velha com Python"
lang: "pt-BR"
source: "https://workshops.hackclub.com/tic_tac_toe/pt-br/"
authors:
  - { name: "Prithul0218", github: "Prithul0218" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

O Jogo da Velha é um jogo que a maioria de nós já jogou quando estávamos entediados na aula. É também um desafio clássico de programação quando se aprende uma nova linguagem. Por mais complicado que possa parecer no início, na verdade é bastante fácil de codificar e leva menos de 80 linhas.

![GIF mostrando o jogo Jogo da Velha rodando em um terminal](https://cdn.hackclub.com/01a2b5ca-0904-71c8-9cfa-8c64ac842b79/jogando.gif)

Neste workshop, faremos o Jogo da Velha em Python, e você poderá jogar com um amigo usando o terminal.

## Começando

[Prepare o Python](/docs/place-to-code/#python) e crie um arquivo chamado `main.py`. Salve e pressione F5 no IDLE para testar. No terminal, execute `python main.py`.

## Imprimindo o tabuleiro

Primeiro, precisamos de um tabuleiro para jogar o jogo, é claro. Vamos continuar no terminal! Mas espere, você não pode realmente desenhar no terminal. O que podemos fazer é imprimir linhas horizontais com `--` e linhas verticais com `|`.

```text
   |   |   
---|---|---
   |   |   
---|---|---
   |   |   
```

Vamos começar definindo nossa função principal. Vamos dar-lhe o nome de JogoDaVelha. Você pode ir em frente e desenhar um tabuleiro com `print`. Não se esqueça de executar a função principal no final.

```python
def JogoDaVelha():
  print("   |   |   ")
  print("---|---|---")
  print("   |   |   ")
  print("---|---|---")
  print("   |   |   ")

JogoDaVelha()
```

Ótimo! Imprimimos nosso tabuleiro no terminal. Agora podemos salvar os dados dele em uma variável `tabuleiro`. Quando um jogador escolhe um número no tabuleiro, mudaremos o número correspondente no `tabuleiro` com o sinal dos jogadores - `"X"` ou `"O"`.

```python
tabuleiro = [1, 2, 3, 4, 5, 6, 7, 8, 9]
```

Vamos mostrar o número de cada casa com os valores de `tabuleiro`. Crie a função `ImprimirTabuleiro` dentro de `JogoDaVelha` para poder desenhar o tabuleiro sempre que precisar.

```python
def JogoDaVelha():
  tabuleiro = [1, 2, 3, 4, 5, 6, 7, 8, 9]

  def ImprimirTabuleiro():
    print()
    print('', tabuleiro[0], "|", tabuleiro[1], "|", tabuleiro[2])
    print("---|---|---")
    print('', tabuleiro[3], "|", tabuleiro[4], "|", tabuleiro[5])
    print("---|---|---")
    print('', tabuleiro[6], "|", tabuleiro[7], "|", tabuleiro[8])
    print()

  ImprimirTabuleiro()

JogoDaVelha()
```

Você deve obter algo assim quando você executar o código:

![Mostrando a placa impressa em um terminal](https://cdn.hackclub.com/01a29050-ce6b-7c2e-9ceb-33311f78d9c7/terminal-board.png)

Já temos o tabuleiro no terminal. Chegou a hora de ler as jogadas!

## Obtendo informações do usuário

Temos que receber a informação dos jogadores e mantê-la o mais simples possível. Os jogadores podem digitar qualquer número de 1 a 9 para colocar seu sinal correspondente, `X` ou `O` nas caixas. Vamos imprimir uma mensagem pedindo uma entrada mais tarde no laço de repetição principal. Por enquanto, vamos apenas criar uma função para obter um número válido do usuário. 

Qualquer número fora de 1 a 9 não está no tabuleiro. Podemos simplesmente verificar e converter a entrada para um `inteiro` e checar se ele está dentro de um intervalo de 1 a 10. O intervalo pode ser um pouco confuso, ele consiste em números começando pelo primeiro número, até o número antes do segundo número. Assim, `range(1, 5)` nos dá 1 a 4, `range(50, 100)` nos dá 50 a 99 e assim por diante.

```python
numero = int(input())

if numero not in range(1, 10):
  print("\nNúmero não está no tabuleiro.")
```

Qualquer entrada que não seja um número também é inaceitável. Portanto, você pode utilizar `try... except` para ver se houve algum problema ao converter o `numero` para um `inteiro`. Se o programa não conseguir convertê-lo para um `inteiro`, provavelmente não é um número e podemos imprimir um erro. 

Dessa forma:

```python
numero = input()
try:
  numero = int(numero)
  if numero not in range(1, 10):
    print("\nNúmero não está no tabuleiro.")
except ValueError:
  print("\nIsso não é um número. Tente novamente.")
```

Vamos reunir tudo numa função. O laço `while` repete a pergunta até o jogador digitar um número válido. Nesse caso, `return` devolve o número e encerra a função.

```python
def PegarNumero():
  while True:
    numero = input()
    try:
      numero = int(numero)
      if numero in range(1, 10):
        return numero
      else:
        print("\nNúmero não está no tabuleiro.")
    except ValueError:
      print("\nIsso não é um número. Tente novamente.")
      continue
```
Para testar, chame `print(PegarNumero())`. Digite `a`, depois `10` e, por último, `3`. Só o terceiro valor deve ser aceito. Retire a chamada de teste antes de continuar.

![Código pegando números entre 1 e 9](https://cdn.hackclub.com/01a2b5ca-096f-7d8f-a94f-636ebabd2701/testando-input.png)

## O loop principal

Coloque `PegarNumero` dentro de `JogoDaVelha`, com o mesmo recuo de `ImprimirTabuleiro`. Substitua a chamada isolada a `ImprimirTabuleiro()` dentro de `JogoDaVelha` pelo laço abaixo. Por enquanto, use Ctrl+C para interromper a partida.

```python
acabou = False

while not acabou:
  ImprimirTabuleiro()
  print("Jogador X, escolha um espaço.")
  n = PegarNumero()
  tabuleiro[n - 1] = "X"
	

  ImprimirTabuleiro()
  print("Jogador O, escolha um espaço.")
  n = PegarNumero()
  tabuleiro[n - 1] = "O"
```

O laço continua enquanto `acabou` for `False`. Primeiro, mostramos o tabuleiro e pedimos a jogada de `X`. Subtraímos 1 do número escolhido porque as casas vão de 1 a 9 e os índices da lista vão de 0 a 8. Depois, mostramos o tabuleiro atualizado e repetimos o processo para `O`.

Ambos os jogadores devem agora ser capazes de colocar um sinal em seus turnos. 

![Código recebendo entrada de ambos os jogadores](https://cdn.hackclub.com/01a2b5ca-0a06-7259-a618-a2b9cb867d40/turnos.png)

Mas, nunca verificamos se um jogador ganhou ou se os jogadores ficaram sem jogadas. Vamos agora fazer isso a seguir.

## Checando pela vitória: Quadrado Mágico

Há oito maneiras de ganhar a partida. São três linhas horizontais, três colunas e duas diagonais.

Uma solução é listar as oito combinações vencedoras. Vamos experimentar outra ideia.
O que vamos usar é um [quadrado mágico](https://pt.wikipedia.org/wiki/Quadrado_m%C3%A1gico) ✨. É uma grade quadrada de números que quando somados em linhas ou colunas ou na diagonal, sempre somam um número mágico. Que, em nosso caso, será 15. Esta foto da Wikipedia ilustra bem:

![A magic square: every row, column and diagonal adds up to 15](https://cdn.hackclub.com/01a2b495-c325-7226-b341-4d62cbabd83c/1280px-Magicsquareexample.svg.png)

Para cada trio de casas diferentes ocupado pelo mesmo jogador, somamos os valores correspondentes no quadrado mágico. Se algum desses trios somar 15, o jogador venceu.


## Verificando a vitória: O código

Dentro de `JogoDaVelha`, logo depois de definir `tabuleiro`, guarde os números do quadrado mágico em uma lista.

```python
QuadradoMagico = [4, 9, 2, 3, 5, 7, 8, 1, 6]
```

Este é o primeiro trecho de `ChecaVitoria`. Ele verifica os trios de casas do jogador. Veja o corpo completo da função logo abaixo antes de testar.

```python
for x in range(9):
  for y in range(9):
    for z in range(9):
      if x != y and y != z and z != x:
        if tabuleiro[x] == jogador and tabuleiro[y] == jogador and tabuleiro[z] == jogador:
          if QuadradoMagico[x] + QuadradoMagico[y] + QuadradoMagico[z] == 15:
            print("Jogador", jogador ,"ganhou!\n")
            return True
```

Se ninguém venceu, contamos quantas casas já têm `X` ou `O`. Quando as nove estiverem ocupadas, a partida termina em empate. Este trecho também faz parte de `ChecaVitoria`.

```python
jogadas = 0
for a in range(9):
  if tabuleiro[a] == "X" or tabuleiro[a] == "O":
    jogadas += 1
if jogadas == 9:
  print("O jogo acabou em um empate")
  return True
```

Agora crie `ChecaVitoria` dentro de `JogoDaVelha`, antes do laço principal. Use a função completa abaixo. O `return False` no fim indica que a partida continua.

```python
def ChecaVitoria(jogador):
  jogadas = 0

  for x in range(9):
    for y in range(9):
      for z in range(9):
        if x != y and y != z and z != x:
          if tabuleiro[x] == jogador and tabuleiro[y] == jogador and tabuleiro[z] == jogador:
            if QuadradoMagico[x] + QuadradoMagico[y] + QuadradoMagico[z] == 15:
              print("Jogador", jogador ,"ganhou!\n")
              return True

  for a in range(9):
    if tabuleiro[a] == "X" or tabuleiro[a] == "O":
      jogadas += 1
  if jogadas == 9:
    print("O jogo acabou em um empate")
    return True
  return False
```

Estamos quase terminando. Mas ainda temos uma pequena mudança. Se você tentar colocar um sinal em um espaço que já está ocupado, nosso código irá apenas sobrepor o sinal anterior com o novo. Isto não é permitido no jogo, então vamos consertar esse problema. 
É interessante ter uma função que podemos simplesmente chamar quando for a vez de um jogador, em vez de escrever o mesmo código duas vezes em um loop. Portanto, vamos fazer uma função para isso.

```python
def Turno(jogador):
  while True:
    espaco = PegarNumero() - 1
    if tabuleiro[espaco] not in ("X", "O"):
      tabuleiro[espaco] = jogador
      return
    print("Espaço já ocupado. Escolha outro.")
```

Se a casa já estiver ocupada, o laço pede outra escolha ao mesmo jogador. Se estiver livre, a função marca a casa com `X` ou `O` e encerra o turno.

Nosso loop principal deve agora parecer muito mais limpo. 

```python
while not acabou:
  ImprimirTabuleiro()
  acabou = ChecaVitoria("O")
  if acabou:
    break
  print("Jogador X, escolha um espaço.")
  Turno("X")
  
  ImprimirTabuleiro()
  acabou = ChecaVitoria("X")
  if acabou:
    break
  print("Jogador O, escolha um espaço.")
  Turno("O")
```

**Acabamos!** Confira o arquivo `main.py` completo.

```python
def JogoDaVelha():
  tabuleiro = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  acabou = False
  QuadradoMagico = [4, 9, 2, 3, 5, 7, 8, 1, 6]

  def ImprimirTabuleiro():
    print()
    print('', tabuleiro[0], "|", tabuleiro[1], "|", tabuleiro[2])
    print("---|---|---")
    print('', tabuleiro[3], "|", tabuleiro[4], "|", tabuleiro[5])
    print("---|---|---")
    print('', tabuleiro[6], "|", tabuleiro[7], "|", tabuleiro[8])
    print()

  def PegarNumero():
    while True:
      numero = input()
      try:
        numero = int(numero)
        if numero in range(1, 10):
          return numero
        else:
          print("\nNúmero não está no tabuleiro.")
      except ValueError:
        print("\nIsso não é um número. Tente novamente.")
        continue

  def Turno(jogador):
    while True:
      espaco = PegarNumero() - 1
      if tabuleiro[espaco] not in ("X", "O"):
        tabuleiro[espaco] = jogador
        return
      print("Espaço já ocupado. Escolha outro.")

  def ChecaVitoria(jogador):
    jogadas = 0

    for x in range(9):
      for y in range(9):
        for z in range(9):
          if x != y and y != z and z != x:
            if tabuleiro[x] == jogador and tabuleiro[y] == jogador and tabuleiro[z] == jogador:
              if QuadradoMagico[x] + QuadradoMagico[y] + QuadradoMagico[z] == 15:
                print("Jogador", jogador ,"ganhou!\n")
                return True

    for a in range(9):
      if tabuleiro[a] == "X" or tabuleiro[a] == "O":
        jogadas += 1
    if jogadas == 9:
      print("O jogo acabou em um empate")
      return True
    return False

  while not acabou:
    ImprimirTabuleiro()
    acabou = ChecaVitoria("O")
    if acabou:
      break
    print("Jogador X, escolha um espaço.")
    Turno("X")
    
    ImprimirTabuleiro()
    acabou = ChecaVitoria("X")
    if acabou:
      break
    print("Jogador O, escolha um espaço.")
    Turno("O")


JogoDaVelha()
```

Execute `main.py` e teste a sequência 1, 4, 2, 5, 3. O jogador X deve ganhar na primeira linha. Agora tente jogar duas vezes na mesma casa.

## Hackeando

Agora você tem o controle total sobre este código. Vá em frente e mexa com ele para ver se você pode encontrar maneiras de torná-lo mais divertido. Aqui estão algumas ideias:

- Alterne o primeiro jogador entre X e O cada vez que o jogador optar por jogar novamente.
- Adicione a opção de jogar de novo. Experimente chamar `JogoDaVelha()` dentro de um laço.
- Adicione um recurso de pontuação para registrar a pontuação de cada jogador em vários jogos.
- Programe um jogador de IA com o algoritmo do minimax. Prithul e Noor já fizeram isso!

Convide um amigo para jogar no terminal. Será que vocês conseguem terminar uma partida empatados?
