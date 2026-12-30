---
title: "Mechanical Keyboard: Assigning footprints"
description: Assign switch, diode and MCU footprints to each part of your keyboard schematic.
build_next: [jolts-guides-keeb-05-pcb]
topics: ["Hardware"]
category: "Keyboards and macropads"
order: 4
difficulty: beginner
time: "30 minutes"
source: https://github.com/hackclub/jolts/blob/main/content/guides/keeb/04-footprints.mdx
license: none
changed: rewritten
---

This series uses a Raspberry Pi Pico (RP2040) as its controller.

A footprint tells KiCad the physical size and pad layout for each
component on the PCB. Every physical part in your schematic needs one.
Power symbols and net labels don’t.

Picking the wrong one means a part that will not fit the board you pay
for, so take this step slowly.

### Open the footprint assigner

- Go to **Tools → Assign Footprints** (or click the footprint icon in
  the toolbar).

  ![Footprint assigner](https://cdn.hackclub.com/019d5a45-5db7-7166-a353-789bad1b1e10/image.png)

- The left panel lists footprint libraries. The center panel lists your
  components. The right panel shows the footprints you can choose from.
- To assign one, click a component in the center, type part of the
  footprint name in the filter box at the top, and double-click the
  result on the right. To do several parts at once, select them with
  **Shift** or **Ctrl** first.

## Assigning the Pico

### Assign the Pico footprint

- Click the `RaspberryPi_Pico` component.
- Search for `Module:RaspberryPi_Pico_Common_THT`.
- Double-click the result to assign it. `THT` means through-hole: the
  Pico mounts on two rows of pin headers. Check that you picked the
  through-hole version in the footprint preview.

## Assigning diodes

### Assign 1N4148 to every diode

- Select every diode in the center panel.
- Search for `Diode_THT:D_DO-35_SOD27_P7.62mm_Horizontal`. DO-35 is the
  small glass body the 1N4148 comes in, and 7.62 mm is the distance
  between its two holes.
- Double-click to assign it to all selected diodes at once.

## Assigning switches

### Match each switch to its key width

Select the switches of one width at a time and assign the footprint from
this table. The `u` sizes are the ones you wrote down in part 1.

| Key width     | Switch footprint                  |
| ------------- | --------------------------------- |
| 1u            | `PCM_marbastlib-mx:SW_MX_1u`      |
| 1.25u         | `PCM_marbastlib-mx:SW_MX_1.25u`   |
| 1.5u          | `PCM_marbastlib-mx:SW_MX_1.5u`    |
| 1.75u         | `PCM_marbastlib-mx:SW_MX_1.75u`   |
| 2u and wider  | `PCM_marbastlib-mx:SW_MX_1u`      |

Wide keys still have one ordinary switch in the middle, so they take the
1u switch footprint. Their extra width is handled by the stabilizer.
Click a switch in the list and check its reference (such as `SW12`)
against your schematic so the right ones get the right size.

## Assigning stabilizers

### Assign a stabilizer of the right width

Each `MX_stab` symbol starts with a 6.25u footprint, which is only right
for a 6.25u spacebar. Change every other one to match its key, for
example:

| Key width | Stabilizer footprint              |
| --------- | --------------------------------- |
| 2u        | `PCM_marbastlib-mx:STAB_MX_2u`    |
| 2.25u     | `PCM_marbastlib-mx:STAB_MX_2.25u` |
| 2.75u     | `PCM_marbastlib-mx:STAB_MX_2.75u` |
| 6.25u     | `PCM_marbastlib-mx:STAB_MX_6.25u` |

## Assigning mounting holes

If you added `MountingHole` symbols in part 3, they need a footprint too.
Use `MountingHole:MountingHole_2.2mm_M2` for M2 screws or
`MountingHole:MountingHole_3.2mm_M3` for M3 screws. Pick the size your
case will use. Check the head of the screw as well as the hole so
it won’t hit a switch or a trace.

## Check and save

Every line in the center panel should now show a footprint. Click
**Apply, Save Schematic & Continue**, then **OK**.
