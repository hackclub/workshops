---
title: "Visualizar Dados com Python"
description: "Use Python para criar gráficos e visualizar dados reais"
lang: "pt-BR"
source: "https://workshops.hackclub.com/python_data_viz/pt-br/"
authors:
  - { name: "maddieWillett-boop", github: "maddieWillett-boop" }
  - { name: "vitorvavolizza", github: "vitorvavolizza" }
---

![Stonks](https://cdn.hackclub.com/019c258d-4ca2-79cc-a736-06fc14cee40a/0image_from_ios.jpg)

Você, depois de fazer sua primeira ferramenta de visualização de dados ^

Neste workshop, você usará Python para criar gráficos básicos e visualizações com dados reais. Primeiro, começamos com visualizações gráficas mais simples e aprendemos como torná-las mais personalizadas e complicadas! Você pode desenhar um gráfico à mão sempre que quiser, mas por que não aprender a programar um! Você aprenderá e usará as bibliotecas matplotlib, pandas e numpy, para que possa criar qualquer gráfico ou visualização com que sonhar!

Esse é um exemplo de algo que você terá programado após o workshop:

**![Exemplo do Workshop](https://cdn.hackclub.com/01a2b5c9-f292-7669-99b7-e71936880068/exemplo5.png)**

Exemplo do código final: 
``` python
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

x=np.linspace(0,2,100)
fig,ax= plt.subplots()
ax.plot(x,x,label='Dormir')
ax.plot(x,x**2,label='Se preocupar que o céu esteja caindo...')
ax.plot(x,x**3,label='Ser uma estrela')
ax.set_xlabel('Tempo') #adiciona descrição do eixo X
ax.set_ylabel('Ano') #adiciona descrição do eixo Y
ax.set_title("Enredo do Chicken Little") #adiciona um título
ax.legend() #adiciona legenda ao gráfico
plt.show()
```

# Começando!

Comece acessando o site do [Jupyter](https://jupyter.org/try). Quando você acessar o site, verá algo assim...

**![Mostrando a página inicial do Jupyter](https://cdn.hackclub.com/019c258d-4bb0-7919-82c8-b205241450a2/0image_from_ios.jpg)**

Clique no botão do meio (Try JupyterLab)!

O Jupyter criará um ambiente de programação direto no seu navegador! Após alguns segundos, você verá o seguinte:

![Um bloco de notas Jupyter](https://cdn.hackclub.com/019c258d-46d6-728f-94aa-9fdd88f7894d/0image_from_ios.jpg)

Clique no botão `+` no canto superior esquerdo e selecione Notebook -> Python 3.

![Captura de tela de um bloco de anotações Jupyter mostrando quais etapas executar](https://cdn.hackclub.com/019c258d-45a3-709d-894f-117a67b6045e/0image_from_ios.jpg)

Você deverá ver um novo bloco de notas Jupyter sem título.

![Um bloco de notas Juypter sem título](https://cdn.hackclub.com/019c258d-430f-7f41-972a-2ef1b8920428/0image_from_ios.jpg)

**Nunca usou o Jupyter? Aqui está tudo o que você precisa saber:**

- Um bloco de notas é feito de caixas chamadas **células**. Você escreve o código em uma célula.
- Pressione **Shift + Enter** para executar a célula em que você está, ou clique no botão de play no topo. O resultado aparece logo abaixo dela.
- Clique no botão **+** no topo do bloco de notas para adicionar uma nova célula.
- As células se lembram umas das outras. Se você importar algo na primeira célula e executá-la, as células abaixo também podem usar.
- Se algo travar, escolha **Kernel > Restart Kernel** no menu e execute suas células de novo, começando pela primeira.

# Importando bibliotecas!

Primeiro, precisamos importar as [bibliotecas](https://docs.python.org/3/library/) que usaremos para este projeto. Cada linguagem de programação tem diferentes “classes” que você precisa usar para acessar variáveis ​​específicas. A mesma coisa ocorre no Python, mas, em vez disso, elas são conhecidas como bibliotecas.

![Princesa Belle em sua biblioteca maravilhosa](https://cdn.hackclub.com/019c258d-b1c7-7302-9399-ee1e7685a731/0file_from_ios.gif)

Neste workshop usaremos as bibliotecas [pandas](https://pandas.pydata.org/), [numpy](https://numpy.org/) e [matplotlib](https://matplotlib.org/)

**Pandas**: Não é o animal peludo em que você está pensando; o pandas é uma maneira fácil e eficiente de usar análise de dados open source.
![gif de pandas fofos](https://cdn.hackclub.com/019c258d-4922-7234-80d4-ff63812adf23/0file_from_ios.gif)

**Matplotlib**: É uma biblioteca de inserção que usa uma extensão matemática numérica Numpy.

**Numpy**: É uma biblioteca Python que é muito boa com arrays e funções matemáticas difíceis.

# Inserção de linha simples!

**Nota: Personalize suas inserções e gráficos! (Descrições, valores, etc.)**

Na primeira linha do seu novo bloco de notas Jupyter sem título, adicione o seguinte código:

```python
import pandas as pd 
import matplotlib.pyplot as plt 
```

O código acima importa o Pandas e a Matplotlib para este projeto para que possamos ter acesso a certas variáveis ​​e métodos disponíveis nessas bibliotecas!

Debaixo dessas duas linhas, adicione:

```python
x=[x*2 for x in range (100)]
y=[y*2 for y in range (100)]

plt.plot(x,y)
```

Este trecho de código criará os intervalos em nossos eixos x e y e `plt.plot` representará os pontos que queremos! Neste exemplo, não há pontos específicos sendo inseridos, estamos apenas fazendo uma função linear básica.

Depois, adicione:

```python
#mostra gráfico
plt.show() 
```

Esta linha mostrará o gráfico e os pontos que traçamos, basicamente dando ao usuário uma saída.

* *`plt.show()` -> mostra a saída do gráfico.*
* *`plt.plot(x, y)` -> insere os pontos.*

Pressione **Shift + Enter** para executar a célula.

**Você deve ver algo parecido com isto...**

**![gráfico linear básico com tendência ascendente](https://cdn.hackclub.com/019c258d-498b-75ec-9c36-0eac4eacbb72/0image_from_ios.jpg)**

![Notebook Jupyter com código e exemplo](https://cdn.hackclub.com/019c258d-4365-7d98-a2d8-7662fa85f1d3/0image_from_ios.jpg)

# Gráfico de barras simples!

Em uma nova seção do seu bloco de notas, adicione:

```python 
import pandas as pd
import matplotlib.pyplot as plt
import random
```

Este código acima importa as bibliotecas novamente. Observe que importamos outra biblioteca chamada `random`. Isso permitirá que um número aleatório seja escolhido cada vez que tivermos um valor `y`. Você poderá ver isso mais tarde em nosso código!

Em seguida, adicione:

```python
x=['Tacos','Burritos','Churros']
y=[random.randint(0,30), random.randint(0,90),random.randint(0,10)]
plt.bar(x,y)
plt.show()
``` 

O código acima nomeia cada uma das barras (define os eixos x e y), cria valores aleatórios de Y usando `random.randint()`, insere nossos pontos e mostra o gráfico!

Ao executar o programa novamente, você verá algo assim:

**![gráfico de barras](https://cdn.hackclub.com/019c258d-4362-7660-87ae-2cce016c4720/0image_from_ios.jpg)**

![notebook jupyter com código e gráfico de barras](https://cdn.hackclub.com/019c258d-af97-734a-bc7a-08fb747f6eab/0image_from_ios.jpg)

# Vamos complicar um pouco mais!

Vamos fazer um gráfico mais personalizado usando três funções diferentes.

## Passo um!

Tenho certeza que todos vocês já adivinharam hehe, importem suas bibliotecas!!!!!!!!!!

![Kermit the Frog Dancing!](https://cdn.hackclub.com/019c258d-4992-7e9e-943f-125365e49cd4/0file_from_ios.gif)

```python
import matplotlib.pyplot as plt 
import numpy as np
```

*Veja que vamos utilizar a numpy agora! :)*

### Espera aí... o que a matplotlib faz?

Estou tãããão feliz que você perguntou!

Para criar o gráfico que queremos fazer, usaremos a biblioteca matplotlib! Que vai...

- Criar um esboço

- Criar eixos

- Criar intervalos de eixos

- Permitir-nos traçar pontos

![Amazed Monkey Meme](https://cdn.hackclub.com/019c258d-4a69-7bd9-9b2d-a6ade750abae/0file_from_ios.gif)

### Ok, agora vamos voltar onde estávamos...

*Certifique-se de que suas bibliotecas sejam importadas!*

## Passo dois!

O código abaixo cria o esqueleto de um gráfico, insere os pontos e mostra a saída!
```python
#cria figura(esqueleto do gráfico)
fig,ax=plt.subplots()
#insere os pontos
ax.plot([1,2,3,4],[1,4,2,3])
plt.show()
```

*Algo que você deve ter notado é o uso de fig, ou também conhecido como [figura](https://matplotlib.org/api/_as_gen/matplotlib.pyplot.figure.html)*.

No código acima, e sempre que quiser criar um gráfico, você usará a fig. Por exemplo, em nosso código até agora, usamos...

```python
fig,ax=plt.subplots()
```

...que cria uma figura em apenas um eixo.

Essas aqui são algumas maneiras em que você pode utilizar as figs:
```python
fig=plt.figure() #cria gráfico vazio que retorna um número
fig,ax=plt.subplots(2,2) #Cria 2 x 2 gráficos de figues
```

Verifique no seu Editor Jupyter!

## Passo três!

*Certifique-se de que as bibliotecas foram carregadas, volte para a Etapa Um, se necessário*.

Coloque o código dos passos três a seis em uma única célula. O Jupyter mostra o gráfico quando a célula termina, então as linhas adicionadas em outra célula não aparecem nele.

Defina o espaçamento do seu eixo x e y...
 ```python
 x=np.linspace(0,2,100)
 ```

\*Lembre-se de importar as bibliotecas!

## Etapa Quatro!

Crie uma figura! Olhe para cima para ver como escrever esse código ...
Aqui vai uma dica:

`fig,ax=plt._____()`

*Ainda com dúvidas? No lugar dos underscores, substitua por `fig,ax=plt.subplots()`.*

O seu gráfico deve parecer com isso...

**![Exemplo após a segunda etapa](https://cdn.hackclub.com/01a2b5c9-f355-7e1e-931b-adf14451417e/exemplo1.png)**

## Passo cinco!

Agora podemos inserir algumas linhas, nesta parte personalize como quiser!

Este exemplo terá 3 funções básicas (linear, quadrada e ao cubo), mas você pode imaginá-la da maneira que quiser!

```python 
ax.plot(x,x,label='Dormir')
ax.plot(x,x**2,label='Se preocupar que o céu esteja caindo...')
ax.plot(x,x**3,label='Ser uma estrela')
```

*`label=` é o nome da sua linha*

*`ax.plot` vai inserir seus pontos/linhas*

Seu gráfico deve se parecer com esse:

**![Depois do passo 5](https://cdn.hackclub.com/01a2b5c9-f3e7-70fa-9bc6-5baef06554c1/exemplo3.png)**

## Passo 6!

Toques finais!

![Bibitty Bobittiy Boo!](https://cdn.hackclub.com/019c258d-4d18-7b5e-ba70-f25426117825/0file_from_ios.gif)

   ```python
   ax.set_xlabel('Tempo') #adiciona descrição do eixo X
   ax.set_ylabel('Ano') #adiciona descrição do eixo Y
   ax.set_title("Enredo do Chicken Little") #adiciona um título
   ax.legend() #adiciona legenda ao gráfico
   plt.show()
   ```

Você deve conseguir algo parecido com isto ...

**![Exemplo Produto Workshop](https://cdn.hackclub.com/01a2b5c9-f292-7669-99b7-e71936880068/exemplo5.png)**

*Se você estiver tendo algum problema, certifique-se de verificar o canto superior direito para verificar se o "kernel" está ligado e configurado para Python 3*
**![No Kernel Error](https://cdn.hackclub.com/019c258d-4886-7ddd-8537-df8ebc767043/0image_from_ios.jpg)**

**Exemplo de código:**

```python 
import pandas as pd
import matplotlib.pyplot as plt
import numpy as np

x=np.linspace(0,2,100)
fig,ax= plt.subplots()
ax.plot(x,x,label='Dormir')
ax.plot(x,x**2,label='Se preocupar que o céu esteja caindo...')
ax.plot(x,x**3,label='Ser uma estrela')
ax.set_xlabel('Tempo') #adiciona descrição do eixo X
ax.set_ylabel('Ano') #adiciona descrição do eixo Y
ax.set_title("Enredo do Chicken Little") #adiciona um título
ax.legend() #adiciona legenda ao gráfico
plt.show()
```

PS. Se você nunca assistiu [Chicken Little](https://youtu.be/PPuk2JQgMkU), deve fazer isso o mais rápido possível, pois está perdendo uma obra-prima animada.

![Chicken Little!](https://cdn.hackclub.com/019c258d-46dd-75ca-a312-2215ae72bc74/0file_from_ios.gif)

# Agora com dados reais!

Até aqui, inventamos os nossos números. Agora vamos desenhar algo real: quanto CO2 há no ar. Cientistas medem isso em um vulcão no Havaí desde 1958. Estas são as médias anuais da [NOAA](https://gml.noaa.gov/ccgg/trends/data.html), a agência dos EUA que cuida do clima e dos oceanos. A unidade é ppm, então 316.91 significa que, de um milhão de partes de ar, cerca de 317 são CO2.

Em uma nova célula, adicione:

```python
import matplotlib.pyplot as plt

anos = [1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2020]
co2 = [316.91, 320.04, 325.68, 331.13, 338.76, 346.35, 354.45, 360.97, 369.71, 379.98, 390.10, 401.01, 414.21]

fig, ax = plt.subplots()
ax.plot(anos, co2, marker='o', label='CO2 em Mauna Loa')
ax.set_xlabel('Ano')
ax.set_ylabel('CO2 (ppm)')
ax.set_title('O CO2 no ar continua subindo')
ax.legend()
plt.show()
```

Execute a célula. Você deve ver uma linha que sobe de 317 para 414 e fica mais inclinada no final.

Duas coisas para experimentar:

- Adicione `ax.set_ylim(0, 450)` antes de `plt.show()`. A linha parece bem mais plana agora, mas os dados são os mesmos! Sempre confira onde o eixo começa quando alguém mostrar um gráfico para você.
- Troque `ax.plot(...)` por `ax.bar(anos, co2, width=3)`. Qual dos dois mostra melhor a mudança?

# Salve seu projeto!

O Jupyter roda no seu navegador, então salve uma cópia no seu computador:

1. Escolha **File > Save Notebook**.
2. Encontre o seu bloco de notas na lista de arquivos à esquerda. O nome termina em `.ipynb`.
3. Clique nele com o botão direito e escolha **Download**.

Para continuar depois, abra o Jupyter de novo e arraste o arquivo `.ipynb` para a lista de arquivos.

Para salvar só um gráfico como imagem, adicione `plt.savefig('meu-grafico.png')` logo antes de `plt.show()`. A imagem aparece na lista de arquivos, e você pode baixá-la do mesmo jeito.

# Hackeando!

**Personalize o seu gráfico totalmente (como eu fiz com o Chicken Little)!
    \-Procure gráficos diferentes como (gráficos de pontos, gráficos de pizza, etc.)**
    
**[Utilizando múltiplos tipos de visualizações e gráficos](https://matplotlib.org/devdocs/gallery/subplots_axes_and_figures/subplots_demo.html):**

```python 
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Ellipse

np.random.seed(19680801)

NUM = 250

ells = [Ellipse(xy=np.random.rand(2) * 10,
                width=np.random.rand(), height=np.random.rand(),
                angle=np.random.rand() * 360)
        for i in range(NUM)]

fig, ax = plt.subplots(subplot_kw={'aspect': 'equal'})
for e in ells:
    ax.add_artist(e)
    e.set_clip_box(ax.bbox)
    e.set_alpha(np.random.rand())
    e.set_facecolor(np.random.rand(3))

ax.set_xlim(0, 10)
ax.set_ylim(0, 10)

plt.show()

#Fonte: https://matplotlib.org/gallery/shapes_and_collections/ellipse_demo.html
```
**![Um gráfico com elipses coloridas aleatórias](https://cdn.hackclub.com/01a2b5c9-f464-7aa4-a272-c3e44bb477eb/particulas.png)**

**OU** 

**Faça um gráfico do que as pessoas pesquisam com o [Google Trends](https://trends.google.com/trends/)!**

1. Pesquise uma palavra no Google Trends, como TikTok.
2. Acima do gráfico de interesse ao longo do tempo, clique na seta de download. Você recebe um arquivo chamado `multiTimeline.csv`.
3. Arraste esse arquivo para a lista de arquivos à esquerda no Jupyter.
4. Execute isto em uma nova célula:

```python
import pandas as pd
import matplotlib.pyplot as plt

# As primeiras linhas do arquivo só o descrevem, então a tabela começa em header=1
dados = pd.read_csv('multiTimeline.csv', header=1, index_col=0, parse_dates=True)

# O Google escreve "<1" para valores muito pequenos, então contamos esses como 0
dados = dados.replace('<1', 0).astype(float)

dados.plot(figsize=(14, 6))
plt.title('Interesse no TikTok ao longo do tempo')
plt.show()
```

Se o Python disser que não encontra o arquivo, confira se o nome está igual. Um segundo download costuma se chamar `multiTimeline (1).csv`.

**![Um gráfico de linha do interesse no TikTok ao longo de um ano](https://cdn.hackclub.com/01a2b5c9-f4fe-7d72-9162-63104f26ba2a/tiktok.png)**

Agora que você terminou de construir este maravilhoso projeto, compartilhe sua bela criação com outras pessoas! Lembre-se, é só mandar a URL do seu projeto!
