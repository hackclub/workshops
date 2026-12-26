---
title: "Flight Controller: Exporting production files"
description: Export Gerbers, drill files and a BOM so the flight controller can be manufactured.
topics: [Hardware, CAD]
difficulty: intermediate
time: "1 hour"
source: https://github.com/hackclub/jolts/blob/main/content/guides/flight-controller/12-fabrication.mdx
license: "No license in the source repo"
---

To get your project ready for submission, we need to export the
production files (gerbers, etc.). These files tell JLCPCB or whatever
board manufacturer how to make the board and which components to place.

![JLCPCB plugin icon](https://cdn.hackclub.com/01a2b4a3-110d-7bac-b086-6890b3c6d722/jlcpcb_plugin_icon.png)

### Install the JLCPCB plugin

- Thankfully, there's a plugin that KiCad has to make this export easy.
  Go to the `Plugin and Content Manager` in KiCad and search for `jlc`.
- You should see this plugin show up:

  ![JLCPCB plugin](https://cdn.hackclub.com/01a2b4a3-1a12-7fc7-b490-74088776bb83/jlcpcb_plugin_install.png)

- Press the install button and then `Apply Pending Changes` to install
  it. Finally, go back to your PCB screen and you should see this icon:

  ![Fabrication icon](https://cdn.hackclub.com/01a2b4a3-226b-776a-a8f0-694a526d6856/jlcpcb_fabrication_icon.png)

### Generate the production files

- A window should open and click `Generate`:

  ![Generate window](https://cdn.hackclub.com/01a2b4a3-2af3-74d5-9368-4859490b61f9/jlcpcb_generate_window.png)

- It should create this directory in the `hardware` folder:

  ![Production folder](https://cdn.hackclub.com/01a2b4a3-3154-7467-8ae4-06ca4d43e749/jlcpcb_production_folder.png)

- But I'm going to copy it out of that folder and move it to the root so
  that reviewing is much easier.

  ![Production folder moved](https://cdn.hackclub.com/01a2b4a3-37a1-7e03-8a03-409a03c26550/production_folder_moved.png)

## Ordering from JLCPCB

### Upload gerbers

- Now open [JLCPCB](https://jlcpcb.com/) and upload the gerbers (ZIP
  file that has the name of the KiCad project) in the `production`
  folder to see how much it costs.

  ![Upload gerbers](https://cdn.hackclub.com/01a2b4a3-3f12-7368-87b0-72d053117011/jlcpcb_upload_gerbers.png)

### Enable PCBA (order 2)

- Select `PCBA` and make sure that it is only one side and that you
  order 2 and not 5 boards assembled to minimize cost:

  ![PCBA settings](https://cdn.hackclub.com/01a2b4a3-45bd-7ecf-973a-d3b33b5d385f/jlcpcb_pcba_settings.png)

### Upload BOM and CPL

- Continue and upload the `BOM and CPL` (BOM = bom.csv, basically the
  components and their ID; CPL = positions.csv, where exactly the
  components are placed):

  ![BOM/CPL upload](https://cdn.hackclub.com/01a2b4a3-4d52-746f-bb26-47c6ff3a9d56/jlcpcb_bom_cpl_upload.png)

- Depending on the sensors you use, you may have to use standard PCBA:

  ![Standard PCBA](https://cdn.hackclub.com/01a2b4a3-5493-7d4a-9cea-a05e5ca13456/jlcpcb_standard_pcba.png)

- If there are any components that have shortfall, then you need to
  order them separately and add them to your library before ordering:

  ![Component shortfall](https://cdn.hackclub.com/01a2b4a3-5ce8-79db-8682-a83b1e0393ec/jlcpcb_component_shortfall.png)

  ![Parts list](https://cdn.hackclub.com/01a2b4a3-658c-76b9-8b79-2dac73168c54/jlcpcb_parts_list.png)

### Confirm the cost

- Continue without placing the parts for now to get the general cost of
  the board:

  ![Final cost](https://cdn.hackclub.com/01a2b4a3-6c5b-7a32-b539-76e1a70d0560/jlcpcb_final_cost.png)

**CONGRATS! YOU'VE MADE YOUR FIRST FLIGHT CONTROLLER!**

Feel free to modify this board to include more sensors, servos,
peripherals, microSD cards (lmao), literally anything you can put your
mind to.
