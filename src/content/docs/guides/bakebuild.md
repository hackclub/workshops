---
title: "BakeBuild: Design a cookie cutter in Onshape"
description: "Trace an outline, add a raised border and export a cookie cutter as a STEP file."
type: jam
ysws: bakebuild
authors:
  - { name: "Kaympe20" }
source: "https://jams.hackclub.com/jam/bakebuild"
topics: [CAD]
category: "Things to design"
difficulty: beginner
time: "1 hour"
thumbnail: "https://cdn.hackclub.com/01a28fe8-06d1-77cd-82bd-804fe686c3dd/0slide1.jpg"
video: "https://youtu.be/-7EXgKwnPW8"
imported: true
changed: improved
---

Let's turn a doodle into a 3D model of a cookie cutter! You'll learn the basics of CAD in Onshape and end up with a STEP file you can open in another CAD program.

## Getting Started
* First, sign up or log into [Onshape](https://www.onshape.com/)
* Once you’re signed in, create a document and name it “Cookie Cutter” or something else relevant

## Picking a design
* Decide what you want to do
    * Talk to your friends and brainstorm ideas
    * Sketch an outline of it using either digital tools or paper
* Find something that has a simple outline, like this loch ness monster!
![Black outline drawing of a loch ness monster](https://cdn.hackclub.com/01a28fe7-eaf9-79a6-b166-589107461335/0picture.png)
* Once you’ve got your outline, save an image of it to your computer and return to Onshape!

## Importing the image into Onshape
* Now that you have your template, we can start designing!
* Click the **+** in the document's tab bar and choose **Import**.
* Select your chosen file and click “open”
* A loading bar will appear and tell you once your image has been successfully imported
![Onshape with an empty part studio and a message that the upload completed](https://cdn.hackclub.com/01a28fe7-ef63-73d7-97fe-f88438dc182f/4image6.png)

## Insert the picture
* Now it’s time to add the image!
* Create a sketch on the top plane and insert the photo
* Using the dropdown from “Insert DXF or DWG,” click on “Insert Image”
* An option to insert an image will appear
![Onshape sketch on the top plane with the Insert image option open in the toolbar menu](https://cdn.hackclub.com/01a28fe7-f1ee-7322-86d9-a42242972fc1/0image7.png)
* Choose your image from the pop-up
* Click two opposite corners on the sketch plane to place the image
* DO NOT CONFIRM YOUR SKETCH YET
![The loch ness monster picture placed on the top plane in Onshape](https://cdn.hackclub.com/01a28fe7-f4bb-7bd0-976d-265c7767ff84/0image8.png)


## Dimension
* Use the dimensioning tool to change the size of your picture
* For this example, scale the outline to fit inside a 100 mm square.
![Setting the height of the picture with the dimension tool in Onshape](https://cdn.hackclub.com/01a28fe7-f7b1-74ef-b66f-0d416970af1d/1image9.png)


## Tracing
* Once you have your image inserted and properly dimensioned, you can start tracing!
* Use the spline tool and click along your outline to trace it out!
    * Finish on the starting point to close the loop. Hide the picture and check for gaps or crossed lines. You can edit the spline points to smooth out tight bends.
* Once you’re happy with your outline, confirm your sketch by clicking on the green checkmark
![The outline of the loch ness monster traced with a blue spline in Onshape](https://cdn.hackclub.com/01a28fe7-fa74-759f-863f-4d67ba8b2d57/2image10.png)

## 3D time
* Once your sketch is confirmed, choose **Extrude → Thin → New**
* Then select the outline of your sketch
![The Onshape extrude panel set to Thin, with the traced outline selected](https://cdn.hackclub.com/01a28fe7-fd14-7335-8a54-bd21af8517c3/0image11.png)
* Set the wall thickness to about 2 mm and the depth to 12.7 mm for this example. Check that the preview leaves the middle empty, then confirm the extrude.

## Pretty little border

Let's give one end a wider rim.

1. Show the original outline sketch again. Start a second [Thin extrude](https://cad.onshape.com/help/Content/PartStudio/extrude.htm) and select the **same closed curve**. Choose **Add** so the rim joins the first wall.
2. Set the depth to 2 mm, pointing along the wall from the same sketch plane. Set the thickness to about 5 mm. Use **Flip wall** if needed so the extra width goes outwards and overlaps the wall.
3. Rotate the preview. One end should have a wide, flat lip and the other should keep its narrow edge. If the lip crosses itself around a tight bend, reduce its width or smooth the sketch.
4. Confirm and hide the sketch. Check the Parts list for a single part.

![A second thin extrude that adds a border along the bottom edge of the cookie cutter](https://cdn.hackclub.com/01a28fe7-ffae-7b44-ba3c-3b1888e72552/2image13.png)

## Admire it!

Look at your finished design! Check that you can see all the way through the middle.

![The finished 3D model of the loch ness monster cookie cutter](https://cdn.hackclub.com/01a28fe8-020a-7401-bada-5fdf289f6f77/3image14.png)

## Export
* Now it’s time to export it!
* Open the menu on your Part Studio tab and choose [Export](https://cad.onshape.com/help/Content/File/exporting_files.htm).

![The right-click menu of the Part Studio tab with Export selected](https://cdn.hackclub.com/01a28fe8-0472-7c5f-a337-a7dac0dbf7a4/4image15.png)
* A pop up will appear
* Name your file something relevant and boring like “Cookie Cutter” again
* Select “STEP” for the format
* Click the blue export button
* You should now have a STEP file of your cookie cutter saved to your computer

Import the STEP file into a fresh document. Check that the border is attached, the center is open and the overall dimensions match your sketch.
