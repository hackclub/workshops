---
title: "Minecraft shaders 6: fog"
description: "Add distance fog to finish your first shader pack."
type: guide
authors:
  - { name: "ascpixi" }
  - { name: "Echo" }
source: "https://github.com/hackclub/lumen/blob/main/src/content/docs/guides/06-fog.mdx"
topics: ["Games"]
category: "Minecraft"
order: 16
languages: ["GLSL"]
ysws: lumen
difficulty: intermediate
time: "30 minutes"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2b4a7-43e1-7aeb-a91e-df741a227aa8/fog-toomuch.png"
---

**Fog** gives the appearance of distant objects fading out into the distance. Fog is quite easy to implement, as we have **depth** information for all on-screen pixels! With that, we can change the color of a pixel depending on the distance from the player.

Carry on from [part 5](/guides/minecraft-shaders-5-shadows/). Our `composite.fsh` file is getting a bit big. Let's create a new pair of files - `composite1.vsh` and `composite1.fsh`. These will run *after* `composite`!

Save these two files in your shader pack’s `shaders` folder. In the later examples, add the lines marked `+` and remove the ones marked `-`. Leave the marks themselves out of the files.

```glsl title="composite1.vsh"
#version 330 compatibility

out vec2 texcoord;

void main() {
	gl_Position = ftransform();
	texcoord = (gl_TextureMatrix[0] * gl_MultiTexCoord0).xy;
}
```

The vertex shader is exactly the same as `composite.vsh`, as we're not really doing much there. The fragment shader, however, will be different!

```glsl title="composite1.fsh"
#version 330 compatibility

uniform sampler2D colortex0;
uniform sampler2D depthtex0;

uniform mat4 gbufferProjectionInverse;

in vec2 texcoord;

vec3 projectAndDivide(mat4 projectionMatrix, vec3 position){
  vec4 homPos = projectionMatrix * vec4(position, 1.0);
  return homPos.xyz / homPos.w;
}

/* RENDERTARGETS: 0 */
layout(location = 0) out vec4 color;

void main() {
  color = texture(colortex0, texcoord);

  float depth = texture(depthtex0, texcoord).r;
  if (depth == 1.0){
    return;
  }

  vec3 ndcPos = vec3(texcoord.xy, depth) * 2.0 - 1.0;
  vec3 viewPos = projectAndDivide(gbufferProjectionInverse, ndcPos);
}
```

You'll notice that we kept some of the code we've defined before in `composite.fsh`. We'll need them when computing fog. It's generally a good idea to reduce code duplication by moving functions like `projectAndDivide` to separate files, like `/lib/util.glsl`! When your shader is going to become more complex, consider moving re-used code to `.glsl` files.

## The Fog is Coming
Fog only appears in distant areas. Let's use the `far` uniform to see what we consider as the furthest point from the player. That uniform is basically just the render distance, in blocks! As the distance from the camera to the terrain approaches `far`, we should transition to our fog color.

Here's how we do that with GLSL:

```diff title="composite1.fsh"
#version 330 compatibility

uniform sampler2D colortex0;
uniform sampler2D depthtex0;

uniform mat4 gbufferProjectionInverse;
+ uniform vec3 fogColor;
+ uniform float far;

in vec2 texcoord;

vec3 projectAndDivide(mat4 projectionMatrix, vec3 position){
  vec4 homPos = projectionMatrix * vec4(position, 1.0);
  return homPos.xyz / homPos.w;
}

/* RENDERTARGETS: 0 */
layout(location = 0) out vec4 color;

void main() {
  color = texture(colortex0, texcoord);

  float depth = texture(depthtex0, texcoord).r;
  if (depth == 1.0){
    return;
  }

  vec3 ndcPos = vec3(texcoord.xy, depth) * 2.0 - 1.0;
  vec3 viewPos = projectAndDivide(gbufferProjectionInverse, ndcPos);

+ color.rgb = mix(color.rgb, pow(fogColor, vec3(2.2)), length(viewPos) / far);
}
```

We raise `fogColor` to the power of `2.2` to account for the gamma correction applied to the sky. As we're using the default vanilla sky, we can use the Minecraft-defined `fogColor` - however, if, on your journey, you decide to write your own sky rendering, you can choose any other color you'd like!

<img alt="A Minecraft landscape with fog that starts close by" src="https://cdn.hackclub.com/01a2b4a7-43e1-7aeb-a91e-df741a227aa8/fog-toomuch.png" />

The fog works! Actually... it works a little *too* well. There's too much fog! This is because the fog increases linearly as distant objects appear. We want it to only kick in when the objects are *very* far away. We can fix this by using an exponential function!

<img alt="A graph of a straight line and an exponential curve that stays low and then rises fast" src="https://cdn.hackclub.com/01a2b4a7-4d43-7de9-89fc-35a30ca03511/exp.webp" />

This is a graph where X is the distance, and Y is the fog amount. We currently are using the red function - we want to have something more similar to the blue one. Let's define it!

```diff title="composite1.fsh"
#version 330 compatibility

uniform sampler2D colortex0;
uniform sampler2D depthtex0;

uniform mat4 gbufferProjectionInverse;
uniform vec3 fogColor;
uniform float far;

in vec2 texcoord;

+ const float FOG_DENSITY = 5.0;

vec3 projectAndDivide(mat4 projectionMatrix, vec3 position){
  vec4 homPos = projectionMatrix * vec4(position, 1.0);
  return homPos.xyz / homPos.w;
}

/* RENDERTARGETS: 0 */
layout(location = 0) out vec4 color;

void main() {
  color = texture(colortex0, texcoord);

  float depth = texture(depthtex0, texcoord).r;
  if (depth == 1.0){
    return;
  }

  vec3 ndcPos = vec3(texcoord.xy, depth) * 2.0 - 1.0;
  vec3 viewPos = projectAndDivide(gbufferProjectionInverse, ndcPos);

+ float dist = length(viewPos) / far;
+ float fogFactor = exp(-FOG_DENSITY * (1.0 - dist));

- color.rgb = mix(color.rgb, pow(fogColor, vec3(2.2)), length(viewPos) / far);
+ color.rgb = mix(color.rgb, pow(fogColor, vec3(2.2)), clamp(fogFactor, 0.0, 1.0));
}
```

<img alt="A Minecraft landscape with fog only in the far distance" src="https://cdn.hackclub.com/01a2b4a7-54d7-7a7e-a9b2-9f81e0bec9be/fog.png" />

That looks about right! Reload the pack in Iris and compare nearby blocks with the horizon.

`dist` is how far away the pixel is, from `0.0` at the camera to `1.0` at the render distance. The exponential keeps the fog faint for most of that range: halfway out it is only about 8%, at nine tenths of the way it is about 60%, and at `far` it is complete. `clamp` keeps the value between 0 and 1 for anything further than `far`.

`FOG_DENSITY` is a `float`, because it holds a decimal number. Try changing it. Despite its name, a **bigger** value makes the curve stay low for longer, so you see *less* fog, and a smaller value such as `2.0` brings the fog much closer.

## Next steps

<img alt="Congrats! A dinosaur in a party hat in front of the finished shader" src="https://cdn.hackclub.com/01a2b4a7-5d4f-7f07-a964-2a8b42547960/congrats.png" />

Congrats! You just made your very first Minecraft shader. There's a lot of directions where you can take it - make it stylized, realistic, wacky, whatever your heart desires!

If you aren't familiar with GLSL, you can learn more from [The Book of Shaders](https://thebookofshaders.com/01/). This series also explains some techniques more in-depth!

The Iris docs are also a **great** resource. This guide was actually based on the original Iris tutorial! There's a few items you can check off in their [Next Steps](https://shaders.properties/current/guides/your-first-shaderpack/6_next_steps/) chapter.

If you're looking for a community to reach out for help, check out the [shaderLABS Discord server](https://discord.gg/VxppQdwaRG) and the [Iris Discord server](https://discord.gg/the-iris-project-774352792659820594).

Here's a bunch of other helpful resources:
- [**3blue1brown's linear algebra series**](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab). Linear algebra encapsulates vector and matrix operations - something *very* handy for shader development.
- [**Iris reference docs**](https://shaders.properties/current/reference/overview/). You can see all of the uniforms, programs, etc. that Iris offers.
- [**shaderLABS's shader tricks**](https://shaderlabs.org/wiki/Shader_tricks) that are quite useful to know.
- [**ShaderToy**](https://www.shadertoy.com/) - a sandbox to test out GLSL shaders over a whole screen. Similar to how `composite` works!
- [**Modrinth**](https://modrinth.com), where you can show your shader to the *whole world!*
