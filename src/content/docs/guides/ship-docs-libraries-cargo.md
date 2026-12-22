---
title: "Publishing a Crate to Crates.io"
description: "Set up a Rust project, publish it to Crates.io and release binaries."
type: guide
authors:
  - { name: "i-am-unknown-81514525" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/libraries/cargo.mdx"
topics: [Software]
languages: ["Rust"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
---

CodeBlockTab,
    CodeBlockTabs,
    CodeBlockTabsList,
    CodeBlockTabsTrigger
} from "fumadocs-ui/components/codeblock";

### Installing Rust [step]

You can install rust with `rustup` for the following platforms:

**windows**

<div style={{paddingLeft: 10}}>
    You can download `rustup-init.exe` from https://rust-lang.org/tools/install/
</div>

**linux**

```sh
curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
```

**macos**

```sh
curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
xcode-select --install # If you have done this before, you can ignore it
```

You would be able to select the options for installation. I would recommend proceed with standard installation.

After installing, you would have to restart the shell to load the `cargo` binary.

### Creating a project [step]

You can create a project with `cargo init`:

```shell
cargo init <project_name>
```

Alternatively if you want to create a library project, you can add `--lib` as argument

```shell
cargo init <project_name> --lib
```

### Adding dependency [step]
You can use `cargo add` and `cargo remove` to add/remove dependency. You can find all the different library available
in https://crates.io/.

For example:
```shell
cargo add serde
cargo remove serde
```

There are some common libraries that you might want to use:

- [serde](https://crates.io/crates/serde) for data serialization
- [tokio](https://crates.io/crates/tokio) for asynchronous runtime

### Write your code [step]

Your main file will either be in `src/main.rs` or `src/lib.rs`, depend on whether you are making an application or library.
Reference to https://doc.rust-lang.org/stable/ for resource to learn rust!

### Distributing to crates.io [step] [#crates]

1. Create an account on https://crates.io/, which would require you to sign in with your GitHub
account.

2. Go to the [API token page](https://crates.io/settings/tokens) in account settings to create an API token.

:::caution
Do not share the API token to anyone else, as they might able to upload any crates under your user, and can
potentially upload malicious software.
:::

3. Run `cargo login` on your machine and paste in the API token.
4. Make sure your `Cargo.tmol` included `name`, `version`, `edition`, `repository`, `authors`, `readme`, `description`,
`license` under `[package]`, as they are required to upload to https://crates.io/

For example:

```toml title="Cargo.toml"
[package]
name = "your_project"
version = "0.1.0"
edition = "2024"
repository = "https://github.com/your_username/your_project"
authors = ["your_username" ]
readme = "README.md"
description = "description"
license = "GPL-3.0"
```

5. Write your README (very important!)
6. Run `cargo publish`

### Distribute to GitHub Release (Application only) [step]
1. Run `cargo build --release` to build the application in release mode
:::note
In cases where release mode take a long time to build, you might just want to use incremental debug build,
or try to change the optimization configuration.
:::

2. Find the executable under `target/`
3. Test locally if the executable run correctly
4. Upload your executable to GitHub Release, with note on what OS and architecture it built for
