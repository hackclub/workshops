---
title: "Make a 3D website with Three.js"
description: "Set up Three.js and Vite, then build a 3D scene for the web from scratch."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://docs.google.com/document/d/15haQAF_CrDK76eX_rkcP0wP0LHIMHzZbkuA0DTaHdJk/edit"
topics: ["Web"]
category: "Graphics and animation"
languages: ["JavaScript"]
difficulty: intermediate
time: "2 hours"
finish: false
imported: true
---

Hey guys, welcome to the Polygon YSWS guide where I’ll be helping you make your 3d website for your submission to the Polygon YSWS. This guide will be divided into **3 parts** where you will be learning how to make a 3d website from **SCRATCH**, so lets get into it without further-a-do\!

## Part 1
So, you might be wondering how in the world do we make a 3d website?, and the answer for that my friend is through three.js which is a simple and easy javascript framework that is going to be what we are using to make our awesome 3d website\!

**Firstly**, we will need Node JS installed on our computer as it will be the main thing through which we install the packages. To install Node JS, simply go to [**https\://nodejs.org/en/download**](https://nodejs.org/en/download) select your OS type and simply click install through your OS’s installer. (For Linux, you should be selecting the Standalone Binary option as that is the only option available till now)

For Windows:  

![The Windows Installer button on the Node.js download page](https://cdn.hackclub.com/01a29d45-9b2b-767f-bc14-8ae6dc71ecbc/image1.png)

For MacOS:   

![The macOS Installer button on the Node.js download page](https://cdn.hackclub.com/01a29d45-9bd2-73fa-906e-52c3a94e8d3c/image2.png)

For Linux:  

![The Standalone Binary button for Linux on the Node.js download page](https://cdn.hackclub.com/01a29d45-9c3f-72c9-80dd-90791b68445d/image3.png)

Now that we have Node.js installed on our computer, we can start downloading the packages for three.js and vite (it is a building tool we will be using to run our three.js site). 

Go ahead and open your code editor and create a new project. Then open up a new terminal through which we will be installing all the packages. To install three.js simply type in :

         **npm install \--save three**

Then Node.js will do its magic and you will see that it has added  node\_modules/ and package.json to your project. If you see these files in your project folder then that means that you successfully installed three.js 

Now what we need to do is install vite in the same way we did with three.js, so again go up to your terminal and type in :

       **npm install \--save-dev vite**

This command will install vite onto your project. To test if everything has been successfully installed, add an index.html in your project and edit it to your liking and then run this command onto your terminal : 

    **npx vite**

If everything has been installed successfully, then you should see that the vite development server should run and you should have a local host live server generated and you should see something like this : 

![The terminal after starting Vite, with the local address http://localhost:5173](https://cdn.hackclub.com/01a29d45-9ccf-7b69-a674-b95b7d8a5cd4/image4.png)

You can then head on over to the local host url and you will see your html file that you created and edited, or else if you hadn't then it would show a 404 error.

Lets now dive into how we can transform our website into 3d, to do this create a javascript file and name it whatever you want. This javascript file will be the main anchor point through which we use three.js to implement 4d shapes and models into our website.

**import \* as THREE from 'three';**

**const scene \= new THREE.Scene();**  
**const camera \= new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );**

**const renderer \= new THREE.WebGLRenderer();**  
**renderer.setSize( window.innerWidth, window.innerHeight );**  
**document.body.appendChild( renderer.domElement );**

This is a basic code structure for creating a three.js scene in your 3d website and I’ll explain the code to you line by line so that you can understand it :D

* In the first line what we are doing is we are basically importing the three.js package so that we can use it in our code.  
* In the next block of code, we are defining the variables scene and camera through which we can view our 3d creatives. The parameters of the camera in order are the FOV (field of view), aspect ratio, and the other two are for how far and how near will the object be rendered.  
* In the last block of code we are defining the renderer through which our shapes and models are going to be rendered. We then set the size for the renderer (which is going to be our website's sizes) and then append the renderer onto the html file of ours\!

Now let's add a cube onto the website, and let's make it so that the cube rotates infinitely and we have a solid foundation on how to add animations to 3d objects and shapes.

**const geometry \= new THREE.BoxGeometry( 1, 1, 1 );**  
**const material \= new THREE.MeshBasicMaterial( { color: 0x00ff00 } );**  
**const cube \= new THREE.Mesh( geometry, material );**  
**scene.add( cube );**

**camera.position.z \= 5;**

**function animate() {**

  **cube.rotation.x \+= 0.01;**  
  **cube.rotation.y \+= 0.01;**

  **renderer.render( scene, camera );**

**}**

**animate();**

(Add the code onto the continuation of our javascript file we created)

In the first block we are defining new variables such as geometry, material and cube. In geometry we are creating a Box Geometry where the parameters are used to define the faces and vertices of the cube. Then we use the material variable to put on a texture or color to the cube which in our case is the color green. Then in the cube we define the mesh and pass in the variables geometry and material. We then add the cube to the scene

In the animate function we change the cube’s x and y rotations and make these updates through the renderer.render function which keeps updating infinitely until the website closes.

Now we can head on over to the index.html file and add in this snippet of code into the body tag which connects our javascript file to the html file so that we can see the results.

**\<script type="module" src="/main.js"\>\</script\>**

Now go onto your local host server and you will see the cube that we added earlier in the code and you will also see that it moves around. You will be seeing something like this :   
   

![A green cube on a black page](https://cdn.hackclub.com/01a29d45-9d37-73d1-9690-82906f6484ce/image5.png)

Congratulations you have just completed the first part of the guide, In the next part we will learn how to add textures to shapes and we will create A DONUT :D

## Part 2
So in this part of the guide, we will be learning about textures, scroll animations and also how to improve upon positioning and animating of our 3d shapes. Now let’s move on to learning about textures.

Let’s learn it by trying to add a texture to the cube we have already made, and also as an additional feature lets add orbital controls to our 3d website.

**const geometry \= new THREE.BoxGeometry( 1, 1, 1 );**  
**const texture \= new THREE.TextureLoader().load('zaid.png')**  
**const material \= new THREE.MeshBasicMaterial({map: texture});**  
**const cube \= new THREE.Mesh( geometry, material );**  
**scene.add( cube );**

**camera.position.z \= 5;**

**function animate() {**

  **cube.rotation.x \+= 0.01;**  
  **cube.rotation.y \+= 0.01;**

  **renderer.render( scene, camera );**

**}**

In the code where we declare the cube, we are adding a new variable called texture in which we are using the texture loader to load the texture present in our code directory (replace the ‘zaid.png’ with the image you have stored in your directory). After that, in the material variable we are using the texture as a map for our cube. By updating the code with the new textures, when you run the development server again and open the local host url you should see a cube with your texture on it. In my case it looks like this :

![A cube with a picture on each side](https://cdn.hackclub.com/01a29d45-9dd5-70a6-836a-e4e0897ca77d/image6.png)

And that’s the simplest way to add textures to any shape geometry that you create. Now let’s add a donut into our website as we had promised above\!

Now we are going to add a new code below the code for the cube so that we have an organized and easy-to-understand script.

**const geometry \= new THREE.BoxGeometry( 1, 1, 1 );**  
**const texture \= new THREE.TextureLoader().load('zaid.png')**  
**const material \= new THREE.MeshBasicMaterial({map: texture});**  
**const cube \= new THREE.Mesh( geometry, material );**  
**scene.add( cube );**

**const donut\_geo \= new THREE.TorusGeometry(10, 3, 16, 100);**  
**const donut\_tex \= new THREE.MeshBasicMaterial({ color: 0xffffff });**  
**const donut \= new THREE.Mesh(donut\_geo, donut\_tex);**  
**scene.add(donut);**

**camera.position.z \= 18;**

**function animate() {**

  **donut.rotation.x \+= 0.01;**  
  **donut.rotation.y \+= 0.01;**

  **renderer.render( scene, camera );**

**}**

After adding the highlighted code into our main.js, we can see that our website should have a white torus (we’ll call it a donut :3) orbiting your cube with the texture you have put on it. You can also go further by adding a donut texture to the torus the same way we added one to the cube but for now I’m gonna leave it as it is\!

Note : You might have observed that we removed the rotations for the cube in the animate() function, and this is because I plan to add the rotations for the cube later in the scroll animations.

So about the parameters that we are passing into the TorusGeometry isn't that complicated either, in the first value we are specifying the radius of the torus, just as we do in a circle. Then we are defining the thickness of the tube, you can experiment with the values and see what suits you. Then the last two parameters are the radialSegments and tubularSegments, these are just used to define the shape of the torus.

Now we shall move onto adding stars into our website, cus why not?

**function add\_star() {**  
  **const star\_geometry \= new THREE.SphereGeometry(0.25, 24, 24);**  
  **const star\_material \= new THREE.MeshBasicMaterial({ color: 0xffffff  });**  
  **const star \= new THREE.Mesh(star\_geometry, star\_material);**

  **const \[x, y, z\] \= Array(3)**  
    **.fill()**  
    **.map(() \=\> THREE.MathUtils.randFloatSpread(200));**

  **star.position.set(x, y, z);**  
  **scene.add(star);**  
**}**

**Array(200).fill().forEach(add\_star);**

We are going to add the function add\_star() in which we define the geometry and material for the stars as we did for the other shapes, then what we do is we create an array where we have the values x, y and z and we define their map by calling a math random function which will help us the scatter the stars in the website. We finally then set the dedicated positions and we add the star. Then outside the array we call an array function for 200 stars and specify the add\_star function to it, and by this you will see that you have thousands of white circles (stars\! :D) scattered around the website.

Now let’s move onto the final stage of this part which is scrolling animations for our lovely 3d website with a cube, a donut and also stars\!

For this lets add a function called move\_camera() through which we are going to be constantly changing the movement of the camera when we scroll by which it seems to have a scrolling animation.

But before we do that, we need to make changes in the html file and also add some major changes in the javascript file too.

**\<canvas id="bg"\>\</canvas\>** 

We are going to add this line of code into our html file so that we have a canvas on which we can align our text and 3d elements in a perfect manner.

Now let’s connect this to our javascript file and also don’t forget to add a style.css file and to connect it also to the html file, as that is what we are going to be using to style our website.

**import './style.css';**  
**import \* as THREE from 'three';**

**const scene \= new THREE.Scene();**  
**const camera \= new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );**

**const renderer \= new THREE.WebGLRenderer({**  
  **canvas: document.querySelector('\#bg'),**  
**});**

**renderer.setSize( window.innerWidth, window.innerHeight );**  
**renderer.setAnimationLoop( animate );**

**renderer.render(scene, camera);**

When we add the highlighted code above, we will see that the renderer gets connected with the canvas we have created in the html file, but only this will not give us the desired result, we still have to style the canvas in the css file. So let’s do that real quick. In your style.css file, code this

**canvas {**  
  **position: fixed;**  
  **top: 0;**  
  **left: 0;**  
**}**

After coding the above code into our css file, we will see that the website is up and running as it was before, you might not notice the changes yet but it will surely show when you add your text into it.

Now let’s add our move\_camera() function into the code.

**camera.position.setZ(45);**

**function moveCamera() {**  
  **const t \= document.body.getBoundingClientRect().top;**

  **cube.rotation.y \+= 0.01;**  
  **cube.rotation.z \+= 0.01;**

  **camera.position.z \= t \* \-0.01;**  
  **camera.position.x \= t \* \-0.0000;**  
  **camera.rotation.y \= t \* \-0.0000;**

**}**

**document.body.onscroll \= moveCamera;**  
**moveCamera();**

In the t variable we find out where the user is currently scrolling to and that we can animate it perfectly. Then we add our cube rotations and also our camera movements and after the closing the function we specify the document to call our function when the user starts scrolling.

After adding this and reloading your website, you will see that your scrolling animation isn't quite working the way you wanted it to, so don't worry much as that will be fixed when we add our text through which the user is going to scroll in our website.

And by this we have completed the second part of the three part series of the guide. In the next part we will work on adding text on our website and also how to carefully style it so that it looks good.

## Part 3
Welcome to the final part of the series where we will be completing the website and making your submission ready for the Polygon YSWS. In this part we will be mainly focusing on working on the structuring and styling part of the website.

In the index.html, let’s add a \<main\> tag in which we will put all our elements of the website into. Let’s start by opening the main tag and adding a header to it.

**\<main\>**  
      **\<header\>**  
        **\<h1\>Mohammed Zaid\</h1\>**  
        **\<p\>Meow meow meow purr...\</p\>**  
      **\</header\>**  
**\</main\>**

Now that we have a header and some text below it, let’s add some content into the website through which the user will read what we have in our website (for now I’m using lorem ipsum which is a default place holder text for graphic design, but you should fill it out with whatever of what you wish to).  Below the header we are going to add the following.

**\<section class=”left”\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
      **\</section\>**  
      **\<section class="light"\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**

      **\</section\>**

      **\<section class="left"\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
        **\<p\>**  
          **Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.**  
        **\</p\>**  
      **\</section\>**

This is just a mess of paragraphs which we have put under sections, and you don’t have to worry much about this as it’s just the paragraphs that we are going to have in our website.

Note : Try to add in some creativity too by adding different tags such as a h2 or a h1 and also experiment on what looks good to you and how you want your website to be.

Now we have finished the html part and we are going to move onto styling the website and after this we will have an amazing website ready to be submitted for Polygon YSWS.

**canvas {**  
  **position: fixed;**  
  **top: 0;**  
  **left: 0;**  
**}**

**\* {**  
  **font-family: brandon-grotesque, sans-serif;**  
  **font-weight: 400;**  
  **font-style: normal;**  
**}**

**main {**  
  **color: white;**  
  **position: absolute;**  
  **width: 100%;**  
  **margin: 0px auto;**  
  **padding: 120px 0px;**  
  **display: grid;**  
  **grid-template-columns: repeat(12, 1fr);**  
**}**

  **header {**  
    **background: rgba(15, 15, 15, 0.95);**  
    **grid-column: 2 / span 5;**  
    **font-size: 40px;**  
    **padding: 32px;**  
    **margin-bottom: 350px;**  
  **}**

  **section {**  
    **grid-column: 2 / 8;**  
    **padding: 16px;**  
    **background: rgba(15, 15, 15, 0.95);**  
    **font-size: 20px;**  
    **line-height: 1.5;**  
    **margin-bottom: 350px;**  
  **}**

  **.left {**  
    **grid-column: 6 / 12;**  
  **}**

Let's decode all this code one by one so that you understand what’s going on with this big mess of css code.

* Firstly, for the canvas we are making it perfectly aligned by setting its position to absolute and by centering it for the website.  
    
* Then for the main, we are setting the color as white for all the text in it and we are also setting the position for it as absolute, then we specify the width, margins and the paddings and finally we create a template grid for it  
    
* For the header we set the background to a nice black colour and set its grid properties and then we define the font size and finally the padding and the bottom margin.  
    
* For the section tag we define the grid-column, padding and the background as usual. Then as always we define the font size and the line height for the paragraphs and finally add the bottom margin  
    
* Lastly the left class where we define the grid to position that specific section to be on the left side of the grid.

And there you have it folks, you have officially completed your website and it should look something like this (hoping yours turned out the same :D)

![The finished website: a cube with pictures on its sides, stars behind it and text in front](https://cdn.hackclub.com/01a29d45-9e7e-7834-a9fd-563277512b35/image7.png)
  
Inspired by FireShip’s Tutorial Website

**OTHER GREAT RESOURCES FOR YOUR WEBSITE**

* **https\://threejs.org/docs**  
* **https\://github.com/fireship-io/threejs-scroll-animation-demo**  
* **https\://github.com/mrdoob/three.js/**  
* **https\://threejs.org/manual/**
