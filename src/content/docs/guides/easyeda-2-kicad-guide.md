---
title: "Import EasyEDA parts into KiCad"
description: "Use an LCSC part number to import a symbol, footprint and 3D model into your KiCad project."
type: guide
authors:
  - { name: "spectralo", github: "espcaa" }
credits:
  - { name: "Highway", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/highway" }
source: "https://github.com/hackclub/highway/blob/main/app/views/guides/easyeda2kicad.md"
license: MIT
ysws: highway
topics: ["PCB", "Hardware"]
category: "Learn PCB design"
languages: [Bash]
difficulty: intermediate
time: "30 minutes"
imported: true
changed: rewritten
---


EasyEDA has an immense library of components. What if the part you need is missing from KiCad? In this guide I'll show you how to get the best of both worlds with [easyeda2kicad](https://pypi.org/project/easyeda2kicad/). It imports individual parts. You'll still draw your circuit in KiCad.

## 1. Install the converter

Create or open a KiCad project and save it. Open a terminal in the folder containing your `.kicad_pro` file. We'll install the tool in a Python virtual environment so we don't have to change your PATH.

On macOS or Linux, run these commands with Python 3.9 or newer installed.

```bash
python3 -m venv .venv
source .venv/bin/activate
```

On Windows, open **Command Prompt** in that folder and run these instead.

```bat
py -m venv .venv
.venv\Scripts\activate.bat
```

Then, on any of those systems, run the installer and check that it shows the tool's options.

```bash
python -m pip install --upgrade easyeda2kicad
python -m easyeda2kicad --help
```

## 2. Grab a component

First, check whether KiCad already has the part. If it doesn't, find your component on LCSC and copy the part number that starts with `C`.

<img src="https://cdn.hackclub.com/01a2b488-383c-72c3-a6cf-1e71c3128b13/3nolx5.png" width="600" alt="LCSC part number on a component page">

Try the example below or replace `C2040` with your own ID. Stay in your project folder and give the tool an absolute output path. On macOS and Linux use this command.

```bash
python -m easyeda2kicad --full --lcsc_id=C2040 --output "$PWD/easyeda2kicad" --project-relative
```

In Windows Command Prompt, use the equivalent command below.

```bat
python -m easyeda2kicad --full --lcsc_id=C2040 --output "%CD%\easyeda2kicad" --project-relative
```

`--full` asks for the symbol, footprint and 3D model. Some parts have no model. Look for `easyeda2kicad.kicad_sym` and the `easyeda2kicad.pretty` directory beside your project file before moving on.

## 3. Add the new libraries to KiCad

1. In the Schematic Editor, open **Preferences → Manage Symbol Libraries**. Under **Project Specific Libraries**, use the folder button to add the existing `easyeda2kicad.kicad_sym` file.
2. In the PCB Editor, open **Preferences → Manage Footprint Libraries**. Under **Project Specific Libraries**, add the entire `easyeda2kicad.pretty` folder. Keep the nickname `easyeda2kicad` in both tables.
3. In the Schematic Editor press **A**, expand `easyeda2kicad` and place your symbol. Check its **Footprint** field and inspect the matching footprint in the viewer. Compare the pin numbers, pad spacing and orientation against the part's datasheet. Imported parts can have mistakes!

For another part, run the same command with a different ID and the same output name. If you opened a new terminal, activate the environment again first. The two libraries are already registered for this project.
