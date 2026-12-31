---
title: "Make a Bill of Materials"
description: "List, link, and cost the parts needed to build a hardware project."
type: guide
authors:
  - { name: "Sam Liu", github: "samdev-7" }
  - { name: "Shaurya Tamang", github: "GoTouchGra55" }
credits:
  - { name: "Blueprint", for: "the program it was first written for (ended)", url: "https://github.com/hackclub/blueprint" }
source: "https://github.com/hackclub/blueprint/blob/main/docs/resources/bom.md"
license: none
ysws: blueprint
topics: ["Tools", "Hardware"]
category: "Hardware"
difficulty: beginner
time: "20 minutes"
last_checked: "2026-12-19"
imported: true
---


A BOM, or Bill of Materials, is a list of the parts needed to manufacture a finished product. For an electronics project, keep it in a spreadsheet and export a CSV copy with your design files.

## What is a BOM? Why is this important?


A BOM, or Bill of Materials, is the comprehensive list of **all** required parts that you need to manufacture a finished product. Writing a BOM involves creating a document with a clear, organized structure to list all components, parts, and raw materials needed to manufacture a product. Think of this as a recipe: you need to specify exactly how much of each ingredient is needed, along with accurate costs, to ensure the final product turns out correctly. This is one of the most important parts of an open-source hardware project, as it is impossible to build anything without materials.

--- 
## What Is Included in Your BOM? 

In industrial BOMs, you will generally include information such as part numbers, part names, descriptions, manufacturer/manufacturing method, etc. If you are interested, check out [this BOM writing guide](https://durolabs.co/blog/bill-of-materials-example/)

![Example of a detailed manufacturing bill of materials](https://cdn.hackclub.com/01a2b4a0-96cd-7438-b45c-4de23a5df93f/fbea41efef552a6cc8830f589c44f6f3f2b8e236_pasted_image_20251017223635.webp)
This example shows a detailed manufacturing BOM. A small project can use a simpler table, but the same details make parts easier to identify and order.

For a small hardware project, start with these columns:

1. Product name
2. Product link
3. Product cost
4. Product amount


That is enough to get started. A more useful BOM can also include:

1. Product name
2. Product description
3. Product link
4. Product unit price
5. Product amount
6. Product running total.

I find that this format allows me to track my costs easily. Although the minimum BOM looks simpler, the second example is much easier to actually use and read as you work on your project. 

Here's an example. Adapt the columns to your project; this one includes tax so the budget is visible. 

| Item                              | Description        | Quantity | Unit Price ($) | Total Price ($) | URL                                                                                                                  | Running Total ($ with Tax) |     |
| --------------------------------- | ------------------ | -------- | -------------- | --------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------- | --- |
| Lancer Long Hotend                | Hotend             | 1        | 34.99          | 34.99           | https://peopoly.net/products/magneto-x-lancer-melt-zone?variant=46839304225050                                       | 37.31                      |     |
| CPAP FAN                          | Part-cooling Fan   | 1        | 19.99          | 19.99           | https://www.fabreeko.com/products/cpap-fan-10ws7040-hose-by-mellow                                                   | 58.62                      |     |
| 3010 FAN                          | Hotend Fan         | 1        | 6.69           | 6.69            | https://www.aliexpress.us/item/3256808756746945.html                                                                 | 65.75                      |     |
| BTT Microprobe                    | Bed-Leveling Probe | 1        | 18.99          | 18.99           | https://biqu.equipment/products/microprobe-v1-0-for-b1-printers-h2-extruders-ender-3                                 | 86.00                      |     |
| SKR Mini E3 V3.0                  | MCU                | 1        | 29.98          | 29.98           | https://biqu.equipment/products/bigtreetech-skr-mini-e3-v2-0-32-bit-control-board-for-ender-3?variant=40035469885538 | 117.97                     |     |
| MGN12H Linear Rail Carriage Block | Linear Rail        | 1        | 22.93          | 22.93           | https://www.aliexpress.us/item/2251832643511407.html                                                                 | 142.42                     |     |
| GT2 Timing Belt                   | Belt               | 1        | 2.38           | 2.38            | https://www.aliexpress.us/item/3256805030553800.html                                                                 | 144.96                     |     |


--- 

## How Do I Create a BOM?

Fortunately, there are tools that allow you to easily create a .csv file, without manually writing one. 

Here is an example using Google Sheets. I will use formulas to make the Total Price and Running Total automatically update. 

1. In `E2`, enter `=C2*D2` to multiply the quantity by the unit price.

![Step_1](https://cdn.hackclub.com/01a2b4a0-a191-763c-88db-c74c1c7185d0/19deaef50d30d1524066970c1b76a219ad170939_pasted_image_20251017234942.webp)

You should then drag the blue circle on the bottom right corner to copy the formulas for the below cells. For more information on formatting with Google Sheets, check out this [basic Google Sheets formula guide!](https://www.youtube.com/watch?v=llkP9DxRAPI) 

2\. Running Total.
   
This calculation represents the cumulative total of purchases including sales tax. The formula is:

**Running Total = (Total Price × (1 + Sales Tax Rate)) + Previous Running Total**

### Example with a 6.625% tax rate

**Formula Structure:**
- **Tax Multiplier:** `1.06625 (1 + 0.06625)`
- **Rounding:** Applied to nearest cent using `ROUND` function
- In `G2`, enter `=ROUND(E2*1.06625,2)`.
  - ![roundingexample.0](https://cdn.hackclub.com/01a2b4a0-ab7e-7d93-a2c2-686ed94d368b/85f4db06f3ed14e960764b7143931e6875eed6f3_pasted_image_20251018003730.webp)
- In `G3`, enter `=ROUND(E3*1.06625,2)+G2`. Drag that formula down to the last item.
  - ![roundingexample.1](https://cdn.hackclub.com/01a2b4a0-b628-7905-bff9-bc63b005b7d7/2905b4cb99a86be967c7144cf6372dd936f00b04_pasted_image_20251018003712.webp)

--- 

## How do I export my BOM and put it on GitHub?

1. Click **File**
2. Select **Download**
3. Choose **Comma separated values (.csv)**

![Example BOM exported as a CSV file](https://cdn.hackclub.com/01a2b4a0-c01f-7dde-98de-a69fca165e5a/3479c9e12046945013728171f0a0e4d705464fd1_image.webp)

Keep your original spreadsheet so you can update the formulas. In your GitHub repository, choose **Add file → Upload files**, select the CSV, and commit the change.

For the next step, see the [ordering guide](/guides/jlcpcb-order-settings/) and the [JLCPCB cost guide](/guides/jlcpcb-cost-optimizing/).
