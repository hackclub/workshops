---
title: Ship a command line tool in Rust
description: Build a small CLI with clap, add tests and publish it to crates.io.
author: Hack Club
topics: [Terminal]
languages: [Rust]
difficulty: intermediate
time: 3 hours
last_checked: 2026-11-02
banner:
  content: Sample guide for the design preview. Real guides replace it during the move.
---

You'll build a tool that counts words in files, then publish it so anyone can install it with `cargo install`.

```sh
cargo new wc-rs
cargo add clap --features derive
```
