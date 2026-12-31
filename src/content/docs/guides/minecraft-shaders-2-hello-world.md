---
title: "Minecraft shaders 2: hello, world"
description: "Set up a shader pack template, run it in Minecraft and invert the colours."
type: guide
authors:
  - { name: "ascpixi" }
  - { name: "Echo" }
source: "https://github.com/hackclub/lumen/blob/main/src/content/docs/guides/02-hello-world.mdx"
topics: ["Games"]
category: "Minecraft"
order: 12
languages: ["GLSL"]
ysws: lumen
difficulty: intermediate
time: "45 minutes"
finish: false
imported: true
thumbnail: "https://cdn.hackclub.com/01a2b4a6-95d4-7107-91b8-664b5a3f8696/minecraft-inverted.png"
---

Let's get set up with our Minecraft equivalent to a *"Hello, World!"*. First, head over to <a href="https://github.com/ascpixi/minecraft-shader-template" target="_blank">`ascpixi/minecraft-shader-template`</a>. Create a new repository from this template by clicking ![Use this template](https://cdn.hackclub.com/01a2b4a6-651f-7e8e-abb3-0fd617006211/use-this-template.png), and then `Create a new repository`.

<img alt="GitHub's Use this template menu with Create a new repository selected" src="https://cdn.hackclub.com/01a2b4a6-743a-719b-b1c4-257ffc0d97ea/template-create.png" width="65%" />

This will automatically get you set up with Git, which is super helpful for tracking progress! You can also choose to download the ZIP directly [here](https://github.com/ascpixi/minecraft-shader-template/archive/refs/heads/master.zip).

Clone your new repository (by doing `git clone <URL>` in your terminal *or* by clicking on ![Code](https://cdn.hackclub.com/01a2b4a6-6d99-790a-90ea-6051055f652d/code-button.png), then `Open with GitHub Desktop`), and open it in your code editor of choice. We **strongly** recommend <a href="https://code.visualstudio.com" target="_blank">VS Code</a>, as you'll get syntax highlighting and error reporting in this case.

<img alt="The shader template open in a code editor" src="https://cdn.hackclub.com/01a2b4a6-7c97-7003-bb6b-b8aa9aef954b/vscode.png" width="100%" />

The [template's build file](https://github.com/ascpixi/minecraft-shader-template/blob/master/build.gradle) uses Java 21. Install a [JDK 21](https://adoptium.net/temurin/releases/?version=21) and check `java -version` in a new terminal.

Open your terminal in the folder containing `gradlew`. Run `./gradlew runShaderClient` on macOS or Linux, or `.\gradlew.bat runShaderClient` in Windows PowerShell. If the ZIP lost the executable bit, use `sh gradlew runShaderClient` on macOS or Linux. This will take a while, so feel free to make yourself a nice cup of tea - this will download Minecraft, Iris, Sodium, and all that jazz.

<img alt="Minecraft's title screen" src="https://cdn.hackclub.com/01a2b4a6-8633-7029-b64c-690cf416d315/minecraft.png" width="65%" />

A Minecraft window should pop up. Success! Your shaderpack is already locked and loaded - let's go create a Singleplayer world.

<img alt="A snowy Minecraft world with the shader running" src="https://cdn.hackclub.com/01a2b4a6-8f13-77df-86ae-ee4aaa5a7efb/minecraft-world.png" width="65%" />

You'll notice that the visuals we have are... quite ordinary. That's because the template doesn't change the visuals in any way - it's your canvas! Let's try inverting all colors. Let's go to `shaders/composite.fsh`.

```diff
#version 330 compatibility

uniform sampler2D colortex0;

in vec2 texcoord;

/* RENDERTARGETS: 0 */
layout(location = 0) out vec4 color;

void main() {
-	color = texture(colortex0, texcoord);
+	color = 1.0 - texture(colortex0, texcoord);
}
```

Save the file, leaving out the `-` line and the `+` marker on the new line. Press `R` to reload your shader, and... woah, that's cool!

<img alt="The same Minecraft world with inverted colors" src="https://cdn.hackclub.com/01a2b4a6-95d4-7107-91b8-664b5a3f8696/minecraft-inverted.png" width="65%" />

Mess around with it! Try each trick separately inside `main()` so the last one doesn't overwrite the others.

```glsl
  // Chromatic abberation
  color = vec4(
    texture(colortex0, texcoord).r,
    texture(colortex0, texcoord + 0.01).g,
    texture(colortex0, texcoord - 0.01).b,
    1.0
  );

  // Flipped
  color = texture(colortex0, 1 - texcoord);

  // Make everything red
  color = vec4(texture(colortex0, texcoord).r, 0, 0, 0);
```

Before the next chapter, restore `color = texture(colortex0, texcoord);` and hit `R` to reload your shader.

Now that we got started with our shader, let's get in the weeds of how Minecraft renders stuff, and how we can make it *pretty*.

Next: [Minecraft shaders 3: passes](/guides/minecraft-shaders-3-passes/)
