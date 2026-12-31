---
title: "Packaging a Desktop App for Linux"
description: "Package Electron, Tauri, Python or native apps as AppImages and other Linux formats."
type: guide
authors:
  - { name: "ObayM" }
  - { name: "Eric Zilvytis" }
source: "https://github.com/hackclub/ship/blob/main/content/docs/desktop-apps/linux.mdx"
topics: [Software]
languages: []
difficulty: intermediate
time: "30 minutes"
finish: false
imported: true
changed: improved
---

Linux apps are desktop applications that run on various Linux distributions (like Ubuntu, Fedora, or Arch). The goal is that people can download and launch your app without compiling the source code themselves.

## Choosing a format

Electron and Tauri have built-in packaging tools. For a Python or native app, first build an executable, then use the AppDir steps below to turn it into an **AppImage**. An AppImage gives people one file to run, but it still needs a compatible CPU and system libraries.

### How to use an AppImage

When someone downloads your AppImage, they will typically do this to run it:

```bash
chmod +x MyApp.AppImage
./MyApp.AppImage
```

:::note
You should include these instructions in your `README.md` so people know how to launch your app.
:::

## Common Ways to Package

### Electron Apps
If you are using Electron, `electron-builder` makes it incredibly easy to generate Linux builds.

On Linux, install `electron-builder` with `npm install --save-dev electron-builder`. Add this field inside your `package.json` object, with a comma between fields.

```json
"build": {
  "appId": "com.example.app",
  "linux": {
    "target": ["AppImage", "deb"]
  }
}
```

The `deb` target also needs a `homepage` and an `author` with an email in `package.json`, like `"author": "Your Name <you@example.com>"`.

Then run your build command (e.g., `npx electron-builder --linux`).

### Tauri Apps
For a Tauri project with the npm CLI, request the [AppImage bundle](https://v2.tauri.app/distribute/appimage/) on Linux.

```bash
npm run tauri build -- --bundles appimage
```
:::caution[Important for Tauri]
You must build Tauri Linux apps from a Linux machine or an Ubuntu WSL/Docker environment. You cannot cross-compile for Linux from macOS or Windows easily.
:::

### Python Apps
In the virtual environment where `python main.py` already works, build a single executable.

```bash
python -m pip install pyinstaller
python -m PyInstaller --onefile --name my-app main.py
./dist/my-app
```

If it starts correctly, close it and use `dist/my-app` below.

### C++ / Rust / Go (Native Binaries)

Build a release binary on Linux for the CPU you want to support. For example, in a Go application run `go build -o dist/my-app .` and test with `./dist/my-app`. Substitute your own binary path below if you used a different build system.

### Turn either executable into an AppImage

For this example you'll need a self-contained executable, a 256 × 256 PNG named `my-app.png` and [appimagetool](https://github.com/AppImage/appimagetool/releases) for your architecture. Save the tool alongside the icon as `appimagetool.AppImage`.

An [AppDir](https://docs.appimage.org/reference/appdir.html) is a directory with an executable named `AppRun`, an icon and a desktop entry. Our executable doubles as the launcher.

```bash
mkdir MyApp.AppDir
cp dist/my-app MyApp.AppDir/AppRun
chmod +x MyApp.AppDir/AppRun appimagetool.AppImage
cp my-app.png MyApp.AppDir/
ln -s my-app.png MyApp.AppDir/.DirIcon
```

Save this as `MyApp.AppDir/my-app.desktop`. `Icon` matches the PNG filename without the extension.

```ini
[Desktop Entry]
Type=Application
Name=My App
Exec=AppRun
Icon=my-app
Categories=Utility;
Terminal=false
```

Run these from the directory containing `MyApp.AppDir`.

```bash
./appimagetool.AppImage MyApp.AppDir MyApp.AppImage
chmod +x MyApp.AppImage
./MyApp.AppImage
```

Open a feature that uses an asset, then try the AppImage outside your project folder. The tool packs what you put in the directory. It won't discover missing libraries or images for you.

## Other Formats

- **.deb (Debian/Ubuntu):** Great for users on Debian-based systems. Users install it via `sudo apt install ./app.deb` or `sudo dpkg -i app.deb`.
- **Flatpak / Snap:** Excellent for cross-distribution, but has a steeper learning curve for publishing. You can use them if you're comfortable, but AppImage is usually faster for simple distribution.

## Troubleshooting

:::caution[App won't launch? Missing shared libraries?]
Linux has many distributions, and they don't all have the same pre-installed libraries. If your app requires specific system libraries (like `libssl`, `libgtk-3-0`, or `webkit2gtk`), make sure they are statically linked, bundled with your app, or clearly documented in your README so people can install them.
:::

:::note[Testing your build]
Always test your packaged app on a fresh Linux installation or a Virtual Machine/Docker container to ensure it works without your local dev environment. A common mistake is an executable failing because a local file path was hardcoded or a dependency was only installed globally on the developer's machine.
:::
