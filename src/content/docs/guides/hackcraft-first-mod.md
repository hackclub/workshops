---
title: "Make your first Minecraft command with Fabric"
description: "Add a /hello command to a Fabric mod and try it in a single-player world."
type: guide
authors:
  - { name: "cheyao" }
  - { name: "ItsFelix5" }
source: "https://hackcraft.hackclub.com/guide"
ysws: hackcraft
topics: [Games]
languages: ["Java"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: rewritten
---

Want to see your own code run inside Minecraft? We're going to add a `/hello` command that replies in chat. A little Java helps. If methods and imports are new to you, here's a [quick overview by example](https://learnxinyminutes.com/java/).

## Setting up your project

We're using Minecraft **Java Edition 26.1.2** with [Fabric](https://fabricmc.net/), Fabric API and [JDK 25](https://docs.fabricmc.net/develop/getting-started/setting-up). Pick that game version so the names in the code below match. Download [IntelliJ IDEA](https://www.jetbrains.com/idea/download/) and open it. The **Minecraft Development** plugin under **Plugins** is optional.

Finally, it's time to create a new project!

Use the [Fabric template mod generator](https://fabricmc.net/develop/template/). Enter a mod name like `Friendly Hello`, a package name like `me.example.hello` and select **26.1.2**. Keep Fabric API enabled and use Java. Download and extract the zip.

In IntelliJ, open the extracted folder containing `build.gradle` and `gradlew`. Let Gradle finish downloading dependencies. Set the project SDK under **File → Project Structure** and the Gradle JVM under **Settings → Build, Execution, Deployment → Build Tools → Gradle** to JDK 25.

Now let's launch the game! Choose **Minecraft Client** in the run dropdown and click the green play button. If the profile isn't there, open a terminal in the project folder and run `./gradlew runClient` (Windows PowerShell users can run `.\gradlew.bat runClient`).

![Run Minecraft](https://cdn.hackclub.com/01a2b488-96e1-7a78-85a0-b35dbef8c1fe/run-mc.webp)

Once you see the title screen, quit the game. Now we can tell if a problem comes from the setup or our own code.

## Add a greeting

In `src/main/java`, open the generated class that implements `ModInitializer`. You'll find it inside the folders for your package. Add these lines beside the other imports, below the `package` line.

```java
import net.fabricmc.fabric.api.command.v2.CommandRegistrationCallback;
import net.minecraft.commands.Commands;
import net.minecraft.network.chat.Component;
```

Replace the existing `onInitialize` method, including its `@Override`, with this one. Leave the rest of the class in place.

```java
@Override
public void onInitialize() {
    CommandRegistrationCallback.EVENT.register((dispatcher, registryAccess, environment) -> {
        dispatcher.register(Commands.literal("hello").executes(context -> {
            context.getSource().sendSuccess(() -> Component.literal("Hello from my first mod!"), false);
            return 1;
        }));
    });
}
```

The first callback runs when the game's server builds its list of commands. Even a single-player world has a server! `literal("hello")` registers the name without its slash. The code inside `executes` runs each time you use the command, sends a message to the caller and returns a success value.

## Try it out

Save, run **Minecraft Client** again, create a single-player world and enter `/hello` in chat. You should see “Hello from my first mod!” Change the text, quit and relaunch to test your new greeting. If the command is unknown, check that you edited the main initializer in `src/main/java` and launched the development client from this project.

## Save your work

If you have Git installed, run `git init` in the project folder, check the files with `git status` and commit your source and build configuration in IntelliJ's **Commit** tab. Leave generated files like the `build` and `run` folders out of the commit.

Want to give your command an argument next? Try [Fabric's command guide for 26.1.2](https://docs.fabricmc.net/26.1.2/develop/commands/basics).
