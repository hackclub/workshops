---
title: "Stasis: Make a Custom Mouse"
description: "Make sure to set the document units to mm!"
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/stasis/blob/main/app/starter-projects/content/squeak.mdx"
license: "No license in the source repo"
ysws: stasis
topics: ["Hardware"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
---

# Make a Custom Mouse

[Duplicate this document](https://cad.onshape.com/documents/dc873a91dab732fb6d2334be/w/241c2014482818f7feb51fe4/e/4e6e0c7fa5f4e2a286b91a54) to get the official design files for the Bambu mouse kit.  

Make sure to set the document units to mm!  

When you open your design, it should look like this:

![tut_0](https://cdn.hackclub.com/01a28fe5-b895-7f06-9caf-8e6fcd1a84a7/303d6f71d20b857c40991b5a4a0a9e8a51d7982e_tut_0.webp)

Flip to the bottom of your base and start a new sketch. Make it look how you want your base to look.  

![tut_1](https://cdn.hackclub.com/01a28fe5-b922-76b8-8c11-93595940d33f/8cfbb29c74c1b58e23dbe290d88fafb99ac8715c_tut_1.webp)

Make sure that your section turns dark gray. This means you created a closed shape and can perform 3D operations using that section.  

Finish your sketch, then select the extrude tool:

![tut_2](https://cdn.hackclub.com/01a28fe5-b9b9-7b6c-94dd-b7db4b345011/f7dde5c58e6ec087f8742a39613da9eb27816bd0_tut_2.webp)

Your case should look like this now:

![tut_4](https://cdn.hackclub.com/01a28fe5-ba51-7e31-bf6e-7b5f48ec46e0/165213d6007b4ff82e27464eb2e6e6ad007c56c3_tut_4.webp)

Select the top of your extrude:

![tut_3](https://cdn.hackclub.com/01a28fe5-bb87-757b-9210-68bb805ab4cc/5a17b5b6339098108f680a47002f7cf39c4a7194_tut_3.webp)

Extrude using add mode by ~25mm. This is roughly how tall you want the top of your mouse to be:

![tut_5](https://cdn.hackclub.com/01a28fe5-bc9d-7ae9-841f-32857e3034cb/1ae41833b76ac895d77bb197e31bd15ecb811343_tut_5.webp)

Select the inner area of your extrude:

![tut_6](https://cdn.hackclub.com/01a28fe5-bd52-7784-bca1-cf835f4fec66/7d6b6e0a4f0219837338b3a67022ea2f84860483_tut_6.webp)

Extrude inwards by the same height you extruded outwards:

![tut_8](https://cdn.hackclub.com/01a28fe5-be2b-7d99-921d-0667f0cabd3d/6ee47a4a507bbade49924b78240f3c2c61f3699e_tut_8.webp)

Using the view cube, view your mouse from the left or right side:

![tut_34](https://cdn.hackclub.com/01a28fe5-becf-7472-8d0a-7e8d696147bd/ad71fa2da29b1f9cfcacee9ba3647ce8ebf87fd4_tut_34.webp)

Start a new sketch on the right plane. Draw the horizontal profile you want:

![tut_9](https://cdn.hackclub.com/01a28fe5-bf62-7cc6-ade6-2ab48d424f8b/447b94996b1822526756ca7495c52c7027121d78_tut_9.webp)

Use the extrude tool in remove mode to remove sections you don't want:

![tut_10](https://cdn.hackclub.com/01a28fe5-c018-7499-a22e-8717a30dfaf2/82196ab66cfc6b2919055ab6427ff53202ddcb5f_tut_10.webp)

Change the view mode to translucent:

![tut_37](https://cdn.hackclub.com/01a28fe5-c0f4-7693-80b8-f48f590feb77/9dbf566e3f8188ec4ff6be698db78b57e81be94a_tut_37.webp)

Your mouse should look something like this now:

![tut_39](https://cdn.hackclub.com/01a28fe5-c1c5-77aa-af13-49e5cc341069/869af7a6e380f400a844decf1382ab4345b6c323_tut_39.webp)

Hide all unnecessary parts except for mid, screw4, screw5, wheel, pcb, and base:

![tut_41](https://cdn.hackclub.com/01a28fe5-c272-7b4b-b8f8-d8b02ae8ce3f/fc02c3b217da4f535d047498f8c62526f768848b_tut_41.webp)

Your mouse should now look like this:

![tut_40](https://cdn.hackclub.com/01a28fe5-c2f9-72ae-89b2-979c0f1ce843/48286798c2dcc73ab49ccac23c4ec52feb959287_tut_40.webp)

Make sure there is at least a 2mm gap between the edge of the blue block and your outline.  

Use the view cube to return to 'shaded with edges' mode.  

Head to the bottom of your mouse. Hide the mid and base. Use the shell tool on the bottom:

![tut_11](https://cdn.hackclub.com/01a28fe5-c377-7945-ae4a-bc32726c6f75/af14ce42fe607ab4d051da57375c1a3d68960615_tut_11.webp)

Your mouse should look like this now:

![tut_35](https://cdn.hackclub.com/01a28fe5-c43c-7c83-9b2f-7b6be2d83340/3e2a7812a72a96a29bdeb8611573ed927af6525b_tut_35.webp)

Remove any extra rings by extruding in remove mode by 2mm:

![tut_16](https://cdn.hackclub.com/01a28fe5-c4fb-7181-999f-1a15ef1dd915/9ea01762934d628691cf0e58addcd0aef6b4b359_tut_16.webp)

Click on the top face of the view cube to see your mouse from the top plane. Create a new sketch:

![tut_13](https://cdn.hackclub.com/01a28fe5-c598-7c2f-961e-abe1b635bcbe/df1eab2d4eee911b8ad0de37eedbcf8161cd5f50_tut_13.webp)

Finish your sketch and remove to create a through hole:

![tut_14](https://cdn.hackclub.com/01a28fe5-c66b-70f7-b55d-56cfc7fa11df/42758237a19e1e219417e76ff2ec30e98813bcc9_tut_14.webp)

Using the plane tool in plane point mode, create a new plane at the center of the wheel:

![tut_17](https://cdn.hackclub.com/01a28fe5-c71e-7352-badc-4cfee0736fa6/469c9189090297e2af3e2905aea24d41fb95fa69_tut_17.webp)

Start a new sketch on the new plane. Set your view as transparent:

![tut_36](https://cdn.hackclub.com/01a28fe5-c7cd-78a5-926a-f990ac14ee3b/05a94f097859af1c1df6c7a2b01b62aa03404e1d_tut_36.webp)
![tut_38](https://cdn.hackclub.com/01a28fe5-c84f-7c40-be4c-1e8a21fb31c7/528b19efb97da36a151d7b308e94a9a8945ef4ac_tut_38.webp)

Draw a wedge that can press down on the buttons:

![tut_18](https://cdn.hackclub.com/01a28fe5-c901-7ca7-ab6e-3e7078fc90b0/14a197806dae10ada5fca089f919db0ac409f977_tut_18.webp)

Extrude symmetrically by ~44mm to cover the buttons:

![tut_19](https://cdn.hackclub.com/01a28fe5-c9b8-7a43-9f79-d122de33829d/2ef9058b222e7aa51254e32d23ab7d000633a849_tut_19.webp)

Remove symmetrically by ~26mm:

![tut_20](https://cdn.hackclub.com/01a28fe5-ca3f-766d-83f8-541187b973c4/106e2d6cbb3abbb1d3129140a3f98ea5d7c5b469_tut_20.webp)

Ensure your wedges are within the yellow area:

![tut_47](https://cdn.hackclub.com/01a28fe5-cb04-7608-b2e1-bad88520cc05/d566262b7a10281df443e2f6ddf5672fad80318a_tut_47.webp)

Flip to the bottom of your mouse:

![tut_22](https://cdn.hackclub.com/01a28fe5-cbc9-740f-9209-f08fb976f377/1d285a0405c6a08ea8790a41f459d996b7d25b3f_tut_22.webp)

Start a new sketch on the top face for the clickers. Remove to form a through hole:

![tut_23](https://cdn.hackclub.com/01a28fe5-cc5c-7f71-85a0-87fa3d74d4e0/81cc6b77eccc9b94e6a06a2d053d3c9d4bf7d1b9_tut_23.webp)
![tut_24](https://cdn.hackclub.com/01a28fe5-cd23-7038-bc70-cdff09fab560/0f2399bdd019773346377d42ce45c27ab95cb467_tut_24.webp)

Go to the bottom and extrude the base by 2mm:

![tut_27](https://cdn.hackclub.com/01a28fe5-cdae-7203-a279-8e779ce52cff/7c4a148f644971a1dc8270963e9a499f8a815856_tut_27.webp)

Hide the base to see the result:

![tut_25](https://cdn.hackclub.com/01a28fe5-ce6e-7323-b5e9-07fa9d8ad04b/f967f9ba2b953b0eaa785e18c6fee3946214bf6a_tut_25.webp)

Fillet edges by 0.5mm:

![tut_28](https://cdn.hackclub.com/01a28fe5-cef9-71ec-a549-b96fc211f34a/24bef7303320420e5728896b5fae08c82bbc1257_tut_28.webp)

Go to the side view and set transparent mode:

![tut_48](https://cdn.hackclub.com/01a28fe5-cf9e-7d7f-b840-cbe66bf8b22e/116b6153fb615dfe78d76c00f225623fd8f1aff9_tut_48.webp)

Start a new sketch supporting the top of the base:

![tut_49](https://cdn.hackclub.com/01a28fe5-d033-7b63-8add-5a67b91bd031/209ecfc28b3850ba9f97421b19990bd944602c82_tut_49.webp)

Extrude by ~40mm:

![tut_50](https://cdn.hackclub.com/01a28fe5-d0e1-7a04-87c3-2db467b982ca/50c98899afa80dfc78d5c316aed42f7818fe617e_tut_50.webp)

Go to the bottom and create screw holes. Remove by 2mm:

![tut_51](https://cdn.hackclub.com/01a28fe5-d169-7a1f-9a44-ff4548aa2be1/a972b77ed345ce51c51752629006cdd473c2c46a_tut_51.webp)
![tut_52](https://cdn.hackclub.com/01a28fe5-d225-7389-a9ef-371df61e9bec/d38399d163be3886aedd6c761e7b42cf9e545eae_tut_52.webp)

Add a space to grab the base after inserting it:

![tut_42](https://cdn.hackclub.com/01a28fe5-d2a8-7407-b133-f25252c81673/b36f0b5d3003d532fa6645f2cbe428012ee105b6_tut_42.webp)
![tut_43](https://cdn.hackclub.com/01a28fe5-d340-7d6f-b681-30b525d9ed9c/ab83a2a7be77205749385fb6e957b7b36febcd81_tut_43.webp)

Create a new sketch on the bottom face:

![tut_44](https://cdn.hackclub.com/01a28fe5-d476-73c5-9621-d66ee16c4a3a/780b444f2015b313839ba1d49004e4aab6e9da83_tut_44.webp)

Extrude by 2mm:

![tut_45](https://cdn.hackclub.com/01a28fe5-d547-754c-8c21-09303b8f6496/4023b1717e6d0583b82837ced0ac10e663452edb_tut_45.webp)

---

Yippee! Thanks for getting through the tutorial :D  

Before submitting, review your design for possible issues (intersecting parts, disconnected parts, impossible overhangs, etc.).  

Questions? Reach out to @idksarah in [#squeak on Slack](https://hackclub.slack.com/archives/C094458MVMX).
