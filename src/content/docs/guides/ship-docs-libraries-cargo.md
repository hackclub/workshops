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
time: "45 minutes"
finish: false
imported: true
changed: rewritten
---

Set up a Rust project, publish it to crates.io and release binaries. Write a README that shows how to use it before you publish. For an application, doing both lets people either download it or build it with cargo.

### Installing Rust

You can install rust with `rustup` for the following platforms:

On Windows:

You can download `rustup-init.exe` from https://rust-lang.org/tools/install/

On Linux:
```sh
curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
```

On macOS:
```sh
curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
xcode-select --install # If you have done this before, you can ignore it
```

Choose the standard installation, reopen your terminal and check that `cargo --version` works.

### Creating a project

Pick a unique crate name before publishing. We'll make a library here.

```shell
cargo new guide-greeting --lib
cd guide-greeting
```

Replace the contents of `src/lib.rs` with a function and a test.

```rust
pub fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}

#[test]
fn greets_by_name() {
    assert_eq!(greet("Sam"), "Hello, Sam!");
}
```

`pub` lets other crates call the function. `format!` builds a string and the final expression returns it. Run `cargo test` and check that the test passes. For an application, omit `--lib` and put your `fn main()` in `src/main.rs` instead.

### Adding a dependency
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

### Preparing your crate

Keep the `[package]` section Cargo generated in `Cargo.toml`. Add a description and the licence you chose. Here's an example for a project you want to release under MIT.

```toml
[package]
name = "guide-greeting"
version = "0.1.0"
edition = "2024"
description = "Format a greeting for a name"
license = "MIT"
```

You can use `license-file` for a licence in a file. `repository`, `authors` and `readme` are optional. Add a `README.md` with an example like `guide_greeting::greet("Sam")`. Notice how Rust uses an underscore for the hyphen in our crate name.

### Distributing to crates.io

1. Run `cargo package --list` and check the files for secrets. Commit the files you intend to release, then run `cargo publish --dry-run` to package and verify the crate locally.
2. When your own library is ready to share, sign in to [crates.io](https://crates.io/) with GitHub. Add and **verify your email** in Account Settings.
3. Create a [publishing token](https://crates.io/settings/tokens), run `cargo login` and paste it at the prompt. Keep the token private.
4. Run `cargo publish`. Check your crate page for the new version. Published versions cannot be overwritten. See the [Cargo publishing guide](https://doc.rust-lang.org/cargo/reference/publishing.html) for updates.

### Distribute to GitHub Release (Application only)
1. Run `cargo build --release` to build the application in release mode
:::note
In cases where release mode take a long time to build, you might just want to use incremental debug build,
or try to change the optimization configuration.
:::
2. Find the executable under `target/release/`
3. Run the executable locally and check its output
4. Upload your executable to GitHub Release, with note on what OS and architecture it built for
