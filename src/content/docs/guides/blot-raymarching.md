---
title: "Raymarching in Blot"
description: "Render 3D shapes with lighting and shadows using raymarching."
type: guide
authors:
  - { name: "Henry Bass", github: "henrybass" }
source: "https://github.com/hackclub/blot/blob/main/guides/raymarching.md"
license: MIT
ysws: blot
topics: ["Software"]
tags: ["blot"]
category: "Blot drawings"
languages: ["JavaScript"]
difficulty: advanced
time: "1 hour"
finish: false
imported: true
---

:::note
This guide uses Blot's old turtle functions, such as `drawTurtles`, which the current [Blot editor](https://blot.hackclub.com/editor) no longer includes. Paste the setup code below at the very top of your program, write the guide's code under it, and keep `drawTurtles` or `renderTurtles` as the last line.

<details>
<summary>Setup code</summary>

```js
// Old Blot turtle functions, rebuilt on the current toolkit (bt)
const rand = bt.rand;
const randInRange = bt.randInRange;
const noise = bt.noise;
const lerp = (a, b, t) => a + (b - a) * t;

class Turtle extends bt.Turtle {
  constructor(start) {
    super();
    if (start) this.jump(start);
  }
  get end() { return this.path.at(-1).at(-1); }
  get ct() { return bt.bounds(this.path).ct; }
  join(other) { this.path.push(...other.path); return this; }
  resample(step) { bt.resample(this.path, step); return this; }
  iteratePath(fn) { bt.iteratePoints(this.path, fn); return this; }
  interpolate(t) { return [...bt.getPoint(this.path, t)]; }
  getAngle(t) { return bt.getAngle(this.path, t); }
  getNormal(t) { return bt.getNormal(this.path, t); }
  rotate(angle, origin) { bt.rotate(this.path, angle, origin); return this; }
  translate(offset) { bt.translate(this.path, offset); return this; }
}
const createTurtle = (start) => new Turtle(start);

// Draws the turtles, scaled to fit Blot's 125 x 125 mm page
function drawTurtles(turtles) {
  const lines = [turtles].flat().flatMap((turtle) => turtle.lines());
  if (lines.length === 0) return;
  const { width, height, cc } = bt.bounds(lines);
  bt.scale(lines, 115 / Math.max(width, height), cc);
  bt.translate(lines, [62.5, 62.5], cc);
  setDocDimensions(125, 125);
  drawLines(lines);
}
const renderTurtles = drawTurtles;
```

</details>
:::

The goal of this guide will be to simulate 3D environments, with realistic lighting and shadows. By the end, you should have something like this:

<img 
  alt="Raymarching in Blot"
  src="https://cdn.hackclub.com/01a2b487-989d-7b03-b229-c33cd8b65cae/00image.webp"
  width="512"
/>

Let's start by thinking about how vision works in real life. Light rays come from sources such as the sun, bounce around, and eventually, some of them arrive at our eyes. We could simulate each ray coming from the light source, but this would be really slow. Most light rays miss our eyes, resulting in many redundant calculations. A better approach is to simulate the process of vision in reverse:

- Shoot light rays from the camera
- Find where and what they hit
- From there, cast them in the direction of a light source, to see if they're in a shadow

<img
  alt="wikipedia image"
  src="https://cdn.hackclub.com/01a2b487-9a56-784e-ae5e-c787f3a9653b/Ray_trace_diagram.svg"
  width="512"
/>

The next obvious problem is exactly how to determine if each ray actually hits any objects in the scene. In typical ray tracing, this is done with defined intersection functions for each object: That function directly determines where a given ray will intersect some surface. To render objects with complex geometry, you often have to break those objects down into smaller building blocks for which you already know an intersection function. The problem is, this can be quite slow.

Luckily, an alternative exists. In ray marching, there's no need to have an intersection function. Instead, we can use something called a Signed Distance Field, or SDF. This, instead of directly telling us if a given ray will intersect an object, simply tells us how far the ray is from the closest point of that object. From there, we can use the following algorithm:

- Find how far a ray is from the nearest object
- Move the ray forwards by that distance, as we know that that's the farthest it can go without having a chance of hitting anything
- If the new minimum distance is below some low threshold, the ray has probably hit some object. Otherwise, repeat this sequence of steps until it does hit something.

<img
  alt="wikipedia image"
  src="https://cdn.hackclub.com/01a2b487-a47e-7599-ad8f-2fd2764212c5/Visualization_of_SDF_ray_marching_algorithm.png"
  width="512"
/>

Then, once we've hit an object, we should cast a ray at each light source. If the ray hits some object on its way to a light source, then it should be a shadow. Otherwise, it's illuminated.

We can then do a few more calculations to determine exactly how dark it should be shaded, and then finally we draw it to the screen.

With the basic algorithm planned, let's start writing code.

First, initialize a turtle:
`const t = new Turtle()`

### Then, let's start defining some objects.

A Vec3, or 3 dimensional [vector](<https://en.wikipedia.org/wiki/Vector_(mathematics_and_physics)>), is a mathematical object with some position. You can think of it as a set of 3 numbers, pointing to some location in space. They're a fundamental object in linear algebra, a mathematical subject used heavily in 3D graphics. For a good introduction to linear algebra, watch the first few episodes of [Essence of Linear Algebra](https://www.youtube.com/watch?v=fNk_zzaMoSs&list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) by 3Blue1Brown.

There are a few basic functions we'll want to use with vectors:

- Vectors can be added and subtracted, which corresponds to adding and subtracting each of their components.

- We'll also want to find the distance between 2 vectors. This is done with a 3D generalization of the [Pythagorian Theorem.](https://en.wikipedia.org/wiki/Pythagorean_theorem) You can think of this as finding the hypotenuse of a triangle where the position of each vector corresponds to a vertex.
- Vectors can be scaled by [scalars](<https://en.wikipedia.org/wiki/Scalar_(mathematics)>), which are essentially just ordinary numbers. This is done by multiplying each component of the vector by the scalar, effectively expanding or shrinking it.
- We also need to know how large a vector is. This is done by just finding the distance between the vector and the point 0, 0, 0.
- When a vector is normalized, we're scaling it down or up to be a [Unit Vector.](https://en.wikipedia.org/wiki/Unit_vector) We do this when we only care about the direction of a vector, not how large it is. This is done by dividing it by its size.
- Lastly, we'll want a way to compute the [Dot Product](https://en.wikipedia.org/wiki/Dot_product) of two vectors. This is an operation that takes in 2 vectors and returns a scalar corresponding to how parallel they are. If two vectors are perpendicular, the dot product is zero. If they're parallel, the dot product is 1. This is done by multiplying each of the components of one vector by each component of another, and then adding the results together.

In code, that class looks like this:

```js
class Vec3 {
  constructor(x, y, z) {
    this.x = x
    this.y = y
    this.z = z
  }

  add(other) {
    return new Vec3(other.x + this.x, other.y + this.y, other.z + this.z)
  }

  subtract(other) {
    return new Vec3(this.x - other.x, this.y - other.y, this.z - other.z)
  }

  dist(other) {
    return Math.sqrt(
      (other.x - this.x) ** 2 +
        (other.y - this.y) ** 2 +
        (other.z - this.z) ** 2
    )
  }

  scale(scalar) {
    return new Vec3(this.x * scalar, this.y * scalar, this.z * scalar)
  }

  magnitude() {
    return this.dist(new Vec3(0, 0, 0))
  }

  normalized() {
    return this.scale(1 / this.magnitude())
  }

  dot(other) {
    return this.x * other.x + this.y * other.y + this.z * other.z
  }
}
```

Great! Now we can get to defining the physical objects in the scene. Each one should hold a position, an SDF, and optionally other attributes like size.

A sphere is simple:

The SDF is just the distance between a given point and the center, minus the radius.

```js
class Sphere {
  constructor(pos, radius) {
    this.pos = pos
    this.radius = radius
  }

  SDF(pos) {
    return pos.dist(this.pos) - this.radius
  }
}
```

Visually, in 2D, the Signed Distance Field looks like this:

<img alt="A signed distance field of a circle: negative numbers in green inside it and positive numbers in red outside"
  src="https://cdn.hackclub.com/01a2b487-9d12-7b53-87db-2c89fd7aa02f/iu"
  width="512"
/>

Next, here's a cube:

```js
class Cube {
  constructor(pos, size) {
    this.pos = pos
    this.size = size
  }

  SDF(pos) {
    return (
      Math.max(
        Math.abs(pos.x - this.pos.x),
        Math.abs(pos.y - this.pos.y),
        Math.abs(pos.z - this.pos.z)
      ) - this.size
    )
  }
}
```

The cube SDF simply finds the distance between the cube and a given position in the x, y, and z direction, and takes the maximum. Lastly, we subtract the size. This is quite similar to the SDF of a sphere, but instead of computing the distance in 3D with the Pythagorean Theorem, we compute the 1-dimensional distance 3 times.

Next, let's define planes. The only important attribute these have is a y value, as they extend infinitely in every direction. The SDF is also very simple, as it's just the vertical distance between a given point and the plane.

```js
class Plane {
  constructor(pos) {
    this.pos = pos
  }

  SDF(pos) {
    return pos.y - this.pos.y
  }
}
```

If you want, you can define more complex objects too. For example, here's a sphere distorted by [noise](https://en.wikipedia.org/wiki/Gradient_noise). It's identical to a sphere, except for the fact that we randomly disturb the SDF with the Haxidraw editor's built-in fractal noise function. We'll also want to offset the noise sample by some constants, to make it asymmetrical.

```js
class NoisySphere {
  constructor(pos, radius, noiseScale, noiseAmp) {
    this.pos = pos
    this.radius = radius
    this.noiseScale = noiseScale
    this.noiseAmp = noiseAmp
  }

  SDF(pos) {
    return (
      pos.dist(this.pos) -
      this.radius +
      this.noiseAmp *
        noise([
          pos.x * this.noiseScale + 10,
          pos.y * this.noiseScale - 7,
          pos.z * this.noiseScale + 2
        ])
    )
  }
}
```

Those are all the primitive objects we need. From there, we can start defining the other classes, like `LightSource`.

All a light source needs is a position, and radius.

```js
class LightSource {
  constructor(pos, size) {
    this.pos = pos
    this.size = size
  }
}
```

To hold all these things, we can store them in a world object:

```js
class World {
  constructor(objects, lightsources) {
    this.objects = objects
    this.lightsources = lightsources
  }
}
```

The ray is the most important object in raymarching. It's going to hold the logic for marching forwards, and determining if it hits anything.

First, give it a position and direction. These will both be of the class Vec3, as they'll point to a location in 3D space.

```js
class Ray {
    constructor (pos, dir) {
        this.pos = pos
        this.dir = dir
    }
```

The travel function will move the ray along its direction by a given distance. We do this by adding its direction to its position, scaled by the distance we want to travel.

```js
    travel(dist) {
        this.pos = this.pos.add(this.dir.scale(dist))
    }
```

Now, for the cast function. First, take in a camera (we'll define cameras later), and the objects the ray can collide with.

```js
    cast(objects, camera) {
```

Then, we'll need some variables. The `closestDist` records the distance to the nearest object we've found so far. We can set this to infinity when we first start out.

```js
let closestDist = Infinity
```

The `minDist` stores exactly how close a ray should be to an object before we count it as being a hit. Likewise, the `maxDist` is how far the ray can be from the camera before we give up on marching it.

```js
let minDist = 0.01
let maxDist = camera.clipDist
```

The `hitObj` is the current closest object we've found. It's null to start, because we haven't found any objects yet.

```js
let hitObj = null
```

Here's the main loop. As long as the ray hasn't yet collided with anything, and is within range of the camera, we'll check for collisions. We do this by iterating through each object, and using its SDF to find how far away we are. If the current object is the new closest one found, we set it to be our hit object. Then, we travel forward by the closest distance found in the last step.

```js
while (closestDist > minDist && this.pos.dist(camera.pos) < maxDist) {
  closestDist = Infinity
  for (let obj in objects) {
    let dist = objects[obj].SDF(this.pos)
    if (dist < closestDist) {
      closestDist = dist
      hitObj = objects[obj]
    }
  }
  this.travel(closestDist)
}
```

At the end, we'll return all the important information:

- If we hit something
- What we hit
- Where we hit it

```js
        return [closestDist < minDist, hitObj, this.pos]
    }
```

The next function is almost identical to the first. The difference is that here, we're not just looking for hits with any object - we're seeing if it hits a specific one. The point of this function is to check for collisions with light sources, so that we can determine if a given point is in shadow. We also move forwards by a small distance to start with, so that we don't collide with our start object.

The ray marches along, returning false if it collides with something other than the target, and returning true if it's close enough to the target.

```js
    getTarget(target, objects, camera) {
        let closestDist = Infinity
        let minDist = 0.05
        let maxDist = 80
        let hitObj = null
        this.travel(0.01)
        while ((closestDist > minDist) && (this.pos.dist(camera.pos) < maxDist)) {
            for (let obj in objects) {
                let dist = objects[obj].SDF(this.pos)
                if (dist < closestDist) {
                    closestDist = dist
                    hitObj = objects[obj]
                }
            }
            let dist = target.dist(this.pos)
                if (dist < 0.1) {
                    return true
                }
            this.travel(0.05 * closestDist)

        }
        return false
    }
}
```

### There's one more utility function we'll want:

To shade objects later, we're going to need a way to find their [normal vectors](<https://en.wikipedia.org/wiki/Normal_(geometry)>). A normal is a vector pointing directly away from some surface.

<img alt="A curved surface with arrows that point straight away from it, its normal vectors"
  src="https://cdn.hackclub.com/01a2b496-24dd-7433-af8f-a4cd0fe7ce95/1920px-Surface_normals.svg.png"
  width="512"
/>

Because we already know the SDF of a given object, this is actually quite easy. The normal is simply an arrow pointing along the gradient of our signed distance field.

To imagine this, take the diagram below, and reverse the direction of the arrows. Each arrow points in the direction of the SDF gradient. Each arrow is effectively the normal vector to that point in 3D space, relative to the SDF.

<img alt="Arrows that show the direction of a gradient, first towards a centre and then from right to left"
  src="https://cdn.hackclub.com/01a2b487-bd5f-7766-8c1f-5efbdb6f6394/Gradient2.svg"
  width="512"
/>
To find these arrows, we'll just need to determine the local "slope" of the SDF -
if you know calculus, we're basically taking the derivative in 3D. We'll determine
how the SDF changes in response to a really small nudge in the x, y, and z directions.
We then subtract that from the SDF at our start position, giving us the rate of change
in each direction. Finally, we normalize this, to get the normal vector.

```js
function computeNormal(pos, obj) {
  let startSDF = obj.SDF(pos)
  return new Vec3(
    obj.SDF(pos.add(new Vec3(0.001, 0, 0))) - startSDF,
    obj.SDF(pos.add(new Vec3(0, 0.001, 0))) - startSDF,
    obj.SDF(pos.add(new Vec3(0, 0, 0.001))) - startSDF
  ).normalized()
}
```

### Next, let's define the camera.

The camera should first obviously have a position. Next, a field-of-view value. Lastly, a clip distance, to determine how far it can see.

```js
class Camera {
    constructor(pos, fov, clipDist) {
        this.pos = pos
        this.fov = fov
        this.clipDist = clipDist
    }
```

It also needs to have a `getRay` function, responsible for actually casting a ray. It points a ray at a given x and y, then shoots it in that direction.

This is the function that enables the camera to "look" in the direction of a given pixel.

Conceptually, you can think of it like this:

- For a given pixel, match it to a point in 3D space. The x and y of the pixel in the screen will correspond to a physical x and y point on a plane in front of the camera. We then cast the ray in that direction, and render it to the screen depending on what it hits:

<img alt="A ray from the eye through one pixel of a plane in front of the camera"
  src="https://cdn.hackclub.com/01a2b487-c770-7b4f-ab2d-d7688a4ad0f1/RaysViewportSchema.png"
  width="512"
/>

Here's it in code:

```js
    getRay(x, y, world) {
      let ray = new Ray(this.pos, new Vec3(x, y, this.fov))
      return ray.cast(world.objects, this)
    }
```

Next, the `getShadow` function. This takes a point in 3D space, and shoots it at every light source, one at a time. To get realistically blurred shadows, we can aim at a random point within the bounds of the light source, instead of its exact center.

```js
    getShadow(pos, world) {
      for (let i in world.lightSources) {
        let size = world.lightSources[i].size
        let randOffset = new Vec3(Math.random() * size, Math.random() * size, Math.random() * size)
        let diff = world.lightSources[i].pos.add(randOffset).subtract(pos)
        let ray = new Ray(pos, diff)
```

Here's where we actually use `getTarget`. We start by pointing the ray at the light source, plus a random offset within the volume of the light source. Then, we check if it ever reaches that source. If it's a hit, break the loop and return true, otherwise keep iterating through light sources. At the end, if none have been found, return false.

```js
        if (ray.getTarget(world.lightSources[i].pos.add(randOffset), world.objects, this)) return true
      }
      return false
    }
}
```

And that's the camera object!

### So, how do we draw this to the screen?

This whole time, we haven't done much Haxidraw-specific code at all. To actually draw the output, we'll need a way of representing a pixel as a turtle path. To do this, we can use a process called [dithering.](https://en.wikipedia.org/wiki/Dither) Let's take a closer look at the original image, to see how this is used:

<img alt="Close-up of dithering, where darker areas get more crossed lines"
  src="https://cdn.hackclub.com/01a2b487-9ee6-7cd6-932a-99c7b95399e1/0image.png"
  width="512"
/>

Each "_pixel_" is just a set of lines. Darker pixels have 2 lines, and white pixels have none. Zooming out far enough, this gives the illusion of smooth gradients.

Because we only have 3 possible discrete brightness levels, we have to use some randomness to give the illusion of a wider range of colors from farther away. For example, although there appear to be various shades of grey in the below image, each pixel is actually only black or white. The value is determined probabilistically, where pixels that should be shaded darker have a higher probability of being black.

<img alt="A dithered picture made only of black and white dots"
  src="https://cdn.hackclub.com/01a2b487-a709-7aa4-8680-92b13ea9db7c/iu"
  width="512"
/>

Here's what that looks like in the code:

- We go to the x and y values of the pixel.
- If the brightness is lower than a random value, draw a forward slash.
- If it's below another lower threshold, draw a backslash.

```js
function drawPixel(x, y, w, h, brightness) {
  t.up()
  t.goTo([x, y])
  t.down()
  if (brightness < Math.random()) {
    t.goTo([x + w, y + h])
    t.goTo([x, y])
    if (brightness < Math.random() * 0.5) {
      t.goTo([x + w, y])
      t.goTo([x, y + h])
      t.goTo([x + w, y + h])
      t.goTo([x, y])
    }
  }
}
```

### We're ready to build our main render function!

We can define the screen dimensions:

```js
const screenWidth = 3
const screenHeight = 2
```

And then the pixel size: (Tweak this whenever you want, to change the detail of the image! Lower numbers render slower.)

```js
const dx = 0.005
const dy = 0.005
```

```js
function renderFrame(camera) {
  for (let y = -screenHeight/2; y < screenHeight/2; y+= dy) {
    for (let x = -screenWidth/2; x < screenWidth/2; x+= dx) {
```

At each point, we'll get the corresponding ray at that pixel:

```js
      let [hit, hitObj, rayPos] = camera.getRay(x, y, world)
      if (hit) {
```

If we hit something, we'll check if there's a shadow at that hit location:

```js
        let noShadow = camera.getShadow(rayPos, world)
        let brightness = 0;
        if (noShadow) {
```

If there was a shadow, we can leave the brightness at zero - no light is hitting it. _(In real life, there's diffuse ambient lighting, but we're not accounting for that)_. If there wasn't a shadow, that doesn't mean the pixel should be 100% bright, though.

If the vector from the light to the hit point and the normal of the surface are parallel, then the hit point is very directly illuminated. On the other hand, if the two vectors are perpendicular, then we shouldn't shade the point very brightly. We can use the dot product to determine exactly how parallel or perpendicular these vectors actually are.

<img alt="A light shining on a sphere: a direct hit has a dot product near 1 and is bright, a near miss has a low one and is dark"
  src="https://cdn.hackclub.com/01a2b487-9fbb-7403-a46c-d4ccb28fb353/0untitled_1_.png"
  width="512"
/>

```js
let norm = computeNormal(rayPos, hitObj)
```

Iterate through light sources, adding the brightness from each. The brightness is the normalized dot product between the normal and a vector pointing from the light source to the ray position:

```js
for (let i in world.lightSources) {
  brightness += norm.dot(
    world.lightSources[i].pos.subtract(rayPos).normalized()
  )
}
```

Average them out at the end:

```js
          brightness /= world.lightSources.length
        }
```

Draw a pixel with that brightness. If we didn't hit something with the ray at the start, we just skip drawing anything.

```js
        drawPixel(x, y, dx, dy, brightness)
      } else {
        t.up()
        t.goTo([x, y])
      }
    }
```

Go back to the left to render the next line:

```js
    t.up()
    t.goTo([-3, 0])
    t.down()
  }
}
```

And now, finally, we can create a world, and render it! Here, we initialize our camera, light sources, and objects. The parameters are arbitrary, and you can shift them around or add different objects to create any scene you want.

```js
const cam = new Camera(new Vec3(0, 0, 0), 1.0, 20)
const world = new World()
world.lightSources = [new LightSource(new Vec3(20, 10, -5), 5)]
world.objects = [
  new Cube(new Vec3(-2.09, -2, 9.2), 1),
  new Cube(new Vec3(-4.9, -2, 6.3), 1),
  new Cube(new Vec3(1.2, -2, 7.2), 1),
  new Plane(new Vec3(0, -3, 0))
]
renderFrame(cam)
drawTurtles(t)
```

Great job! If all went well, you should have a working 3D renderer for the Haxidraw. It's capable of rendering any shape with a defined SDF, so there are plenty of possibilities to explore. Here are a few scenes I've created with the engine:

<img alt="A rough, shaded asteroid drawn with dots"
  src="https://cdn.hackclub.com/01a2b487-a14d-7f29-8d3a-65bf8f4e8ac2/0image.png"
  width="512"
/>
<img alt="Two spheres and some boxes on a floor, lit by one light"
  src="https://cdn.hackclub.com/01a2b487-a285-7fd4-b0f7-b71190cdd008/0image.png"
  width="512"
/>

The result of an interesting graphical glitch:

<img alt="A rock covered in wavy black and white bands, made by a graphics glitch"
  src="https://cdn.hackclub.com/01a2b487-a86a-7489-9b6a-a02799f4e5c3/0image.png"
  width="512"
/>

And there are plenty more possibilities! In fact, the engine as provided in this guide is quite minimal, and there are plenty of changes that can be made to make it more advanced. Here are a few ideas:

- Add reflections: This can be done by casting another ray from the hit position into the surroundings, and adding the color of the object it hits to the original object.

- Diffuse lighting: This can be done similarly to reflections, by casting many rays randomly from the original ray's hit position, and letting them scatter around the environment. Then, add the average color back to the original object.

- Depth of field: When shooting rays from the camera, first make them pass through a focal point, offset randomly. This should give an adjustable depth-blur effect.

- Try rendering more objects! Plenty of complex shapes have simple SDFs, for example, the amazing [Mandelbulb](https://en.wikipedia.org/wiki/Mandelbulb).
