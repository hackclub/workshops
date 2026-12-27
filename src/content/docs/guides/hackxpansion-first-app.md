---
title: "Writing your first app"
description: "Build an embedded Rust app with a Slint interface that reacts to button presses."
type: guide
authors:
  - { name: "KOEGlike", github: "KOEGlike" }
source: "https://github.com/hackclub/hackxpansion/blob/main/website/src/lib/content/docs/quickstart/first-app.md"
license: GPL-3.0
ysws: hackxpansion
topics: [Hardware]
languages: ["Rust"]
difficulty: intermediate
time: "3 hours"
imported: true
---

This guide will teach you how to create a simple app that uses some buttons.

## Experience needed

To understand this guide, you should have a little programming experience and have read or completed the [First Driver](/guides/hackxpansion-first-driver/) guide. If you don't understand something, Google is your best friend. If you have any further questions, just ask in `#hackxpansion`.

## Download software

- **Slint Extension** This adds syntax highlighting and a live preview to the UI framework.

- All other software needed for the [First Driver](/guides/hackxpansion-first-driver/) guide.

## Set up your app repo

Generally, you should create a new repo for your apps, because they generally should be driver-independent (for example, your app that uses an A button shouldn't care about which button module you plug in as long as it has an A button).

Once you have created your repo on GitHub and cloned it to your local machine, you should run `cargo init --lib .` in your repo directory. This is the same as `cargo new --lib` from the driver guide, but it doesn't create a new directory. Instead, it uses the one that you are currently in.

## Include dependencies

You have to add `xpanse-api` and `slint` as dependencies. Simply run `cargo add xpanse-api slint` in your app directory. You also need a build-time dependency for Slint. Run `cargo add slint-build --build`. These add all the stuff that is needed for creating a basic app to your project. These commands add new entries in `Cargo.toml`.

If your app uses drivers that add non-standard resources to the registry, you also have to add those crates as dependencies that expose these types.

## UI

For the UI, we will use Slint.

For more detailed docs on Slint, check out the [official Slint docs](https://docs.slint.dev/latest/docs/slint/).

### What is Slint?

Your app has two options to put stuff on the screen:

- The first is direct video, where your app directly writes the colors of pixels to the screen, with no middleman. This is very useful for emulators, or if you want to write your own renderer. But this option is very cumbersome to use for simple UI apps.
- The second option is [Slint](https://slint.dev/), a very powerful UI framework. Slint is very similar to JS UI frameworks, like React or Svelte: you can define components, style elements very easily, and use built-in reactivity.

One of the very nifty things about Slint is that it has a live preview, so you can see how your app will look even before you get your console. In the embedded world, this is not a given, so this is a luxury feature. I'll cover later on how to use this.

### Creating a `.slint` file

Slint uses `.slint` files to define UI. So, create a directory called `ui` in the root of your repo, and inside that, a file called `ui.slint` or something similar.

### Setting up a build script

But we have to tell the Rust compiler to use these `.slint` files, so we have to add a build script.

Simply create a `build.rs` file in the root of your repo, and paste this into it:

```rust
fn main() {
    let config = slint_build::CompilerConfiguration::new()
        .embed_resources(slint_build::EmbedResourcesKind::EmbedForSoftwareRenderer);
    slint_build::compile_with_config("ui/ui.slint", config)
        .expect("failed to compile button logger UI");

    println!("cargo:rerun-if-changed=ui/ui.slint");
}
```

If you didn't use `ui.slint` for your Slint file, simply replace `ui.slint` with the name you chose.

Currently, this is what your repo should look like:

```
my-app-repo/
├─ Cargo.toml
├─ build.rs
├─ src/
│  ├─ lib.rs
├─ ui/
│  ├─ ui.slint
```

### Creating a basic UI

In this section, I will explain a basic `.slint` file that displays how many times a button has been pressed.

```slint
// For your app to use your UI, it has to export a component that inherits Window
export component ButtonLoggerUI inherits Window {
    // These are the dimensions of the physical screen
    width: 320px;
    height: 240px;

    // This is a reactive property that we will set from our app's logic code
    in-out property <int> count: 0;

    // White BG
    Rectangle {
        width: parent.width;
        height: parent.height;
        background: #ffffff;
    }

    // Just like flex in CSS
    VerticalLayout {
        width: parent.width;
        height: parent.height;
        alignment: center;

        Text {
            // Displaying the reactive count property
            text: "Clicks: " + root.count;
            color: #008000;
            horizontal-alignment: center;
        }

        // Each app should have a way to exit
        Text {
            text: "Hold A to exit";
            color: #000000;
            horizontal-alignment: center;
        }
    }
}
```

### Using the live preview

_This feature is only available in VS Code_

Open your `.slint` file and click `Show Preview` above your exported component. And voila:

![Slint's live preview with a click counter and the text Hold A to exit](https://cdn.hackclub.com/019feae4-1809-7ca9-a21d-6cd654abb8dc/image.png)

## Business Logic

Now that you are done with the UI, it's time to actually use it in an app.

This is what a basic `lib.rs` of an app should look like. I added comments to explain it:

```rust
#![no_std]

// We use Box and other types that require the heap, so we have to include this
extern crate alloc;

use alloc::boxed::Box;
use core::{future::Future, pin::Pin};

use xpanse_api::{
    app::App,
    interfaces::buttons::{A, Button},
    reexports::{
        defmt,
        embassy_time::Timer,
        slint::{self, ComponentHandle},
    },
    registry::{Registry, ResourceLease},
};

// This will include all the components that we define in `.slint` files
slint::include_modules!();

// Every app is a struct that has all the resources that it needs inside it
pub struct ButtonLoggerApp {
    button: ResourceLease<Box<dyn Button<A>>>,
}

// Every app needs to implement the App trait
impl App for ButtonLoggerApp {
    // This will be the display name in the app list
    const NAME: &'static str = "Button Logger";

    // This function checks if the registry has all
    // the resources that this app *needs* to run, like controls/buttons.
    //
    // And if it can run, it will be added to the app list
    fn can_run(registry: &Registry) -> bool {
        // We check if the registry has an A button
        registry.has::<Box<dyn Button<A>>>()
    }

    // This function takes all the resources that the app needs
    // and creates a new app instance if everything is successful
    //
    // This function can try to take resources that the app
    // doesn't *need* to run. For example, a game can run without sound,
    // but not without buttons.
    fn new(registry: &mut Registry) -> Option<Self> {
        // We try to take an A button
        let button = registry.take_resource::<Box<dyn Button<A>>>()?;
        Some(Self { button })
    }

    // This is where the actual app runs
    fn run<'a>(&'a mut self) -> Pin<Box<dyn Future<Output = ()> + 'a>> {
        // We need a Box because of Rust's async trait requirements
        Box::pin(async move {
            // We try to create an instance of our exported component
            let ui = match ButtonLoggerUI::new() {
                Ok(ui) => ui,
                Err(_) => {
                    defmt::error!("ButtonLoggerApp: failed to create UI");
                    return;
                }
            };

            // We try to show this component on the screen
            if ui.show().is_err() {
                defmt::error!("ButtonLoggerApp: failed to show UI");
                return;
            }

            let mut count = 0u32;
            loop {
                // We wait until the button is pressed
                self.button.resource_mut().wait_for_pressed().await;

                // We count how many milliseconds the button was held
                let mut held_ms = 0;
                while self.button.resource().is_pressed() && held_ms < 1_000 {
                    Timer::after_millis(20).await;
                    held_ms += 20;
                }

                // If the button was held for more than 1000 ms, we exit from the app
                if held_ms >= 1_000 {
                    while self.button.resource().is_pressed() {
                        Timer::after_millis(20).await;
                    }
                    break;
                }

                // If the press was shorter than 1,000 ms, we add 1 to `count`
                count += 1;
                // Slint automatically generates `set_` functions for reactive variables
                ui.set_count(count as i32);
                // Log the count to the console
                defmt::info!("button A pressed (count: {})", count);
            }

            // Hide the UI when the app exits
            if ui.hide().is_err() {
                defmt::error!("ButtonLoggerApp: failed to hide UI");
            }
        })
    }

    // Since we took a button from the registry,
    // we should also give it back
    fn release(self, registry: &mut Registry) {
        registry.return_resource(self.button);
    }
}
```

## Enabling apps with feature flags

Every app in the firmware sits behind its own Cargo feature flag on the `xpanse` crate, so only the apps you enable get compiled into the console image. This keeps flash usage down (important for heavy apps like emulators) and lets contributors test one app in isolation.

The convention is `app-<crate-name>`. The current flags are:

```toml
[features]
default = ["app-neon-beat", "app-snake-game", "app-flappy-bird", "app-cube-game", "app-button-logger"]
app-button-logger = ["xpanse-loader/app-button-logger"]
app-cube-game = ["xpanse-loader/app-cube-game"]
app-neon-beat = ["xpanse-loader/app-neon-beat"]
app-snake-game = ["xpanse-loader/app-snake-game"]
app-nes-emulator = ["xpanse-loader/app-nes-emulator"]
app-doom = ["xpanse-loader/app-doom"]
app-flappy-bird = ["xpanse-loader/app-flappy-bird"]
app-bad-apple = ["xpanse-loader/app-bad-apple"]
```

(The doom crate is called `doom-app`, so its flag is shortened to `app-doom`.)

The apps themselves live in the `xpanse-loader` crate, which lists every app and driver built into the firmware. Each `xpanse` feature turns on the feature with the same name in `xpanse-loader`. There, each app dependency in `firmware/xpanse-loader/Cargo.toml` is marked `optional = true`, and each entry in `APP_CATALOG` (`firmware/xpanse-loader/src/app_loader.rs`) is gated with `#[cfg(feature = "...")]`. An app only shows up in the on-console app picker if its feature is enabled at compile time **and** its `can_run()` check passes at runtime (i.e. the required modules are plugged in).

Useful build commands (run from the `firmware` folder):

```sh
cargo build -p xpanse
# default build: the apps listed under `default`

cargo build -p xpanse --no-default-features --features app-my-app
# build with only your app, for fast iteration

cargo build -p xpanse --no-default-features --features app-neon-beat,app-snake-game,app-flappy-bird,app-cube-game,app-button-logger,app-my-app
# your app plus the defaults

cargo build -p xpanse --all-features
# every app
```

Only the default apps ship on the console. If you want your app enabled by default, mention it in your PR and explain why — most new apps should start as opt-in.

## Adding your app to the firmware

If you followed the driver guide, you should already have a fork and local clone of the main hackxpansion repo. Adding an app is almost the exact process as adding a driver. Here are the steps:

1. Fork and clone the [hackxpansion repo](https://github.com/hackclub/hackxpansion) if you haven't already.
2. Go into the `firmware` folder.
3. Add your app crate as a local workspace dependency under `# Apps` in [`firmware/Cargo.toml`](https://github.com/hackclub/hackxpansion/blob/main/firmware/Cargo.toml). The path should point to your local app repo while you are testing it:

```toml
my-app = { path = "../../my-app" } # This could also be an absolute path
```

4. Add the workspace dependency under `# Apps` in [`firmware/xpanse-loader/Cargo.toml`](https://github.com/hackclub/hackxpansion/blob/main/firmware/xpanse-loader/Cargo.toml), marked as `optional` so it is only compiled when its feature is enabled:

```toml
my-app = { workspace = true, optional = true }
```

5. Add a feature flag for your app, following the `app-<crate-name>` convention. It goes in the `[features]` section of `firmware/xpanse-loader/Cargo.toml`, where it turns on the dependency:

```toml
[features]
# ...
app-my-app = ["dep:my-app"]
```

and in the `[features]` section of `firmware/xpanse/Cargo.toml`, where it turns on the loader's feature. Do not add it to `default` unless you have a good reason — most new apps should be opt-in:

```toml
[features]
default = ["app-neon-beat", "app-snake-game", "app-flappy-bird", "app-cube-game", "app-button-logger"]
# ...
app-my-app = ["xpanse-loader/app-my-app"]
```

6. Add your app to `APP_CATALOG` in [`app_loader.rs`](https://github.com/hackclub/hackxpansion/blob/main/firmware/xpanse-loader/src/app_loader.rs), gated behind your feature flag and following the existing apps:

```rust
#[cfg(feature = "app-my-app")]
AppDescriptor {
    name: my_app::MyApp::NAME,
    can_run: my_app::MyApp::can_run,
    run: run_app_impl::<my_app::MyApp>,
},
```

rust crate names use underscores in code, so a crate named `my-app` in `Cargo.toml` is imported as `my_app`.

7. Build the firmware with only your app enabled by running this from the `firmware` folder:

```sh
cargo build -p xpanse --no-default-features --features app-my-app
```

8. Fix any compilation errors, then publish your app crate on [crates.io](https://crates.io).
9. Replace the local path dependency in `firmware/Cargo.toml` with the version published on crates.io:

```toml
my-app = "0.1.0"
```

10. Run `cargo build -p xpanse --no-default-features --features app-my-app` again to make sure the firmware builds with the published crate. Also run a default `cargo build -p xpanse` to make sure you didn't break the default app set.
11. Make a PR to the hackxpansion repo with your app dependency, feature flag, and `APP_CATALOG` entry.
12. When your modules and console arrive, test the app on the real hardware and fix any bugs.
13. Publish a new version of your app on crates.io if fixes are needed.
14. Make another PR to the hackxpansion repo with the bumped app version.
