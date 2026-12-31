---
title: "Montaña 3D"
description: "Crea una montaña 3D con herramientas de visualización de datos de Python"
lang: "es-419"
source: "https://workshops.hackclub.com/3d_mountain/es-xl/"
authors:
  - { name: "shivesh01", github: "shivesh01" }
---

¡Las montañas son divertidas! Échale un vistazo a esta montaña en Google Maps:

![Monte San Bruno](https://cdn.hackclub.com/019c258c-3e8c-7bc2-8062-8029f25921fe/0ezgif.com-gif-maker.gif)    

La razón por la que te estoy mostrando esto, ¡es porque tú vas a crear tu propia montaña con Python!🐍🚀

![Impresionado g.i.f](https://cdn.hackclub.com/01a2b487-4833-705c-9d87-8d48d12ec689/giphy.gif)

## Empezando

1. [Prepara Python](/docs/place-to-code/#python) en tu computadora y crea un archivo llamado `main.py`.
2. [Descarga los datos del monte San Bruno](https://raw.githubusercontent.com/plotly/datasets/master/api_docs/mt_bruno_elevation.csv). Haz clic derecho, selecciona **Guardar como** y guarda el archivo como `mountain.csv` junto a `main.py`.
3. [Activa un entorno virtual](/docs/place-to-code/#add-a-package) en esa carpeta y ejecuta `python -m pip install pandas matplotlib` en la terminal. Al terminar el taller, ejecuta `python main.py` en esa misma terminal.

---

Usaremos `pandas` para leer y organizar los datos y `matplotlib` para dibujar el relieve.

Comienza por importar estas librerías en la parte superior del archivo `main.py`:
```python
import pandas as pd
import matplotlib.pyplot as plt
```

Una vez que hayas importado estas librerías, agrega una línea en blanco, luego escribe: 

```python
DataFrame = pd.read_csv('mountain.csv', index_col=0)
```

La primera columna solo numera las filas. Con `index_col=0` la usamos como índice para que esos números no se mezclen con las alturas. Nos queda una cuadrícula de 25 filas por 24 columnas.

Debajo de esa línea, agrega:

```python
DataFrame = DataFrame.unstack()
```

`unstack()` recorre la cuadrícula columna por columna y reúne las alturas en una sola lista. El índice de cada altura guarda dos datos, la columna y la fila de origen.

Debajo de eso, escribe:

```python
DataFrame = DataFrame.reset_index()
```

`reset_index()` convierte esas dos etiquetas en columnas normales junto a la altura. Así podremos usarlas como coordenadas.

Debajo de eso, escribe:

```python
DataFrame.columns = ['X', 'Y', 'Z']
```

`X` indica la columna de la cuadrícula, `Y` indica la fila y `Z` es la altura en ese punto. En total tenemos 25 × 24 = 600 puntos.

Debajo de eso, escribe:

```python
DataFrame['X'] = DataFrame['X'].astype(int)
```

Los nombres de las columnas llegan como texto. Si los ordenamos como palabras, `"10"` va antes que `"2"` y el relieve se deforma. Con `astype(int)` recuperamos las coordenadas numéricas. Los valores de `Y` ya son números.

Debajo de esta línea, escribe:

```python
fig = plt.figure(figsize=(6, 8))
```

Aquí estamos utilizando `plt.figure()` para crear una ventana de figura y asignarla a una variable llamada `fig`.

Luego, escribe:

```python
ax = fig.add_subplot(projection='3d')
```

`fig.add_subplot(projection='3d')` agrega un sistema de ejes tridimensionales a la figura. Lo guardamos en `ax`.

Luego, escribe:

```python
ax.plot_trisurf(DataFrame['X'], DataFrame['Y'], DataFrame['Z'], cmap=plt.cm.jet, linewidth=0.2)
```

`plot_trisurf` une los puntos vecinos con triángulos para formar la superficie de la montaña.

- `cmap` define el mapa de colores de la gráfica. Estamos usando el mapa de color `jet`. Aprende más acerca de los diferentes mapas de colores [aquí.](https://matplotlib.org/tutorials/colors/colormaps.html).
- `linewidth=0.2` define el grosor de los bordes de esos triángulos.

![Lista de mapas de colores](https://cdn.hackclub.com/019c258c-3fbe-75a2-8824-bbc63828e5d1/0colormap.gif)

Luego, escribe:

```python
plt.title("Mount San Bruno")
plt.xlabel("x axis")
plt.ylabel("y axis")
```

- `plt.title` agrega un título a la gráfica. 
- `plt.xlabel` y `plt.ylabel` agregan etiquetas a las coordenadas X e Y de la gráfica.

¡Ahora vamos a visualizar la gráfica! 

```python
plt.show()
```

`plt.show()` abre una ventana interactiva con la gráfica.

---

<details>

<summary>Clic aquí para mostrar el código final</summary>

```python
import pandas as pd
import matplotlib.pyplot as plt

DataFrame = pd.read_csv('mountain.csv', index_col=0)

DataFrame = DataFrame.unstack()

DataFrame = DataFrame.reset_index()

DataFrame.columns = ['X', 'Y', 'Z']

DataFrame['X'] = DataFrame['X'].astype(int)

fig = plt.figure(figsize=(6, 8))

ax = fig.add_subplot(projection='3d')

ax.plot_trisurf(DataFrame['X'], DataFrame['Y'], DataFrame['Z'], cmap=plt.cm.jet, linewidth=0.2)

plt.title("Mount San Bruno")
plt.xlabel("x axis")
plt.ylabel("y axis")


plt.show()
```

</details>

![Demo](https://cdn.hackclub.com/019c258b-e1a3-7c10-9946-8239bfc070fe/0ezgif.com-gif-maker__1_.gif)

¡Felicitaciones! ¡Has completado el taller! ¿Bastante sencillo, cierto?

## Hackear

![Felicitaciones g.i.f](https://cdn.hackclub.com/01a2b5cb-86a9-755a-b364-76e3f211fb89/2workshop_happy.gif)

Ahora que has explorado cómo hacer una montaña 3D básica, las posibilidades son infinitas. Los verdaderos científicos de datos usan Python, junto con las herramientas que usaste en este taller, para hacer visualizaciones de datos complejas. Aquí hay algunos ejemplos que se me ocurrieron y que puedes probar, ¡pero trata de encontrar algunas cosas interesantes que puedas hacer además de estas!

- Ejemplo 1, usando datos de Kaggle para crear un volcán en 3D.
  - [Demo imagen](https://cdn.hackclub.com/019c258d-ef6f-72d4-ab9a-b95e3ffc462c/0volcano.gif)
- Ejemplo 2, utilizando un arreglo o matriz y una función coseno para hacer una gráfica de superficie.
  - [Demo imagen](https://cdn.hackclub.com/019c258c-64fb-75a2-b87a-12bc7cf63b83/0screenshot_2021-01-10_at_15.24.00.png)
- Ejemplo 3, utilizando bucles, una lista y una función seno para hacer una gráfica de isolínea.
  - [Demo imagen](https://cdn.hackclub.com/01a2b5be-4cd6-7e83-b57d-47d5a928047f/1screenshot_2021-01-10_at_15.25.30.png)

¡Feliz hackeo!
