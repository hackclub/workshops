---
title: "Design a mouse in Onshape"
description: "Design the case of a custom mouse in Onshape, from the base sketch to the buttons, wheel cut-out and screw bosses."
type: guide
authors:
  - { name: "Aarav J", github: "aaravjhamb" }
source: "https://github.com/hackclub/forge/blob/main/guides/squeak/guide.md"
license: "none"
credits:
  - { name: "Squeak", for: "the mouse kit and its design tutorial", url: "https://github.com/hackclub/squeak/blob/main/src/pages/Design.tsx" }
ysws: forge
topics: ["CAD", "Hardware"]
category: "Things to design"
difficulty: beginner
time: "2-3 hours"
imported: true
---

[Duplicate this document](https://cad.onshape.com/documents/dc873a91dab732fb6d2334be/w/241c2014482818f7feb51fe4/e/4e6e0c7fa5f4e2a286b91a54) to get the official design files for the Bambu mouse kit.  

Make sure to set the document units to mm!  

When you open your design, it should look like this:

![tut_0](https://cdn.hackclub.com/01a2b4a1-8fdf-7496-b004-75aae0683674/303d6f71d20b857c40991b5a4a0a9e8a51d7982e_tut_0.webp)

## Sketch and extrude the base

Flip to the bottom of your base and start a new sketch. Make it look how you want your base to look.  

![tut_1](https://cdn.hackclub.com/01a2b4a1-9957-72b5-8c97-197051c1efed/8cfbb29c74c1b58e23dbe290d88fafb99ac8715c_tut_1.webp)

Make sure that your section turns dark gray. This means you created a closed shape and can perform 3D operations using that section.  

Finish your sketch, then select the extrude tool:

![tut_2](https://cdn.hackclub.com/01a2b4a1-a239-7813-918e-fd72162799aa/f7dde5c58e6ec087f8742a39613da9eb27816bd0_tut_2.webp)

Your case should look like this now:

![tut_4](https://cdn.hackclub.com/01a2b4a1-ab1a-72a8-aa47-aec3476a5168/165213d6007b4ff82e27464eb2e6e6ad007c56c3_tut_4.webp)

Select the top of your extrude:

![tut_3](https://cdn.hackclub.com/01a2b4a1-b64b-7771-b3ee-c8de5a2b546e/5a17b5b6339098108f680a47002f7cf39c4a7194_tut_3.webp)

Extrude using add mode by ~25mm. This is roughly how tall you want the top of your mouse to be:

![tut_5](https://cdn.hackclub.com/01a2b4a1-bfa0-7572-8df9-c8b5aa79424c/1ae41833b76ac895d77bb197e31bd15ecb811343_tut_5.webp)

Select the inner area of your extrude:

![tut_6](https://cdn.hackclub.com/01a2b4a1-c8ae-798f-a684-80e78eab8ef9/7d6b6e0a4f0219837338b3a67022ea2f84860483_tut_6.webp)

Extrude inwards by the same height you extruded outwards:

![tut_8](https://cdn.hackclub.com/01a2b4a1-d231-7c7e-97d9-e5796077c53f/6ee47a4a507bbade49924b78240f3c2c61f3699e_tut_8.webp)

## Sculpt the body profile

Using the view cube, view your mouse from the left or right side:

![tut_34](https://cdn.hackclub.com/01a2b4a1-dc41-7c92-bd47-3128c66d695c/ad71fa2da29b1f9cfcacee9ba3647ce8ebf87fd4_tut_34.webp)

Start a new sketch on the right plane. Draw the horizontal profile you want:

![tut_9](https://cdn.hackclub.com/01a2b4a1-e51c-7611-b497-51827124e598/447b94996b1822526756ca7495c52c7027121d78_tut_9.webp)

Use the extrude tool in remove mode to remove sections you don't want:

![tut_10](https://cdn.hackclub.com/01a2b4a1-f002-7ba8-9d49-1ba3f76f27c4/82196ab66cfc6b2919055ab6427ff53202ddcb5f_tut_10.webp)

Change the view mode to translucent:

![tut_37](https://cdn.hackclub.com/01a2b4a1-f9cf-7dc4-a1a3-7372a1c94f65/9dbf566e3f8188ec4ff6be698db78b57e81be94a_tut_37.webp)

Your mouse should look something like this now:

![tut_39](https://cdn.hackclub.com/01a2b4a2-0261-7f74-abac-7218a73cb16b/869af7a6e380f400a844decf1382ab4345b6c323_tut_39.webp)

## Shell it out

Hide all unnecessary parts except for mid, screw4, screw5, wheel, pcb, and base:

![tut_41](https://cdn.hackclub.com/01a2b4a2-0cf0-732b-a087-575159324a2d/fc02c3b217da4f535d047498f8c62526f768848b_tut_41.webp)

Your mouse should now look like this:

![tut_40](https://cdn.hackclub.com/01a2b4a2-16ff-72bd-8019-eedbe49e77aa/48286798c2dcc73ab49ccac23c4ec52feb959287_tut_40.webp)

Make sure there is at least a 2mm gap between the edge of the blue block and your outline.  

Use the view cube to return to 'shaded with edges' mode.  

Head to the bottom of your mouse. Hide the mid and base. Use the shell tool on the bottom:

![tut_11](https://cdn.hackclub.com/01a2b4a2-205d-7d7a-b86e-0a52f0b0b5c1/af14ce42fe607ab4d051da57375c1a3d68960615_tut_11.webp)

Your mouse should look like this now:

![tut_35](https://cdn.hackclub.com/01a2b4a2-2b68-7662-8e71-5a62ae3f33e5/3e2a7812a72a96a29bdeb8611573ed927af6525b_tut_35.webp)

Remove any extra rings by extruding in remove mode by 2mm:

![tut_16](https://cdn.hackclub.com/01a2b4a2-360d-783d-acf1-3ba07769e5ab/9ea01762934d628691cf0e58addcd0aef6b4b359_tut_16.webp)

## Scroll wheel and button wedges

Click on the top face of the view cube to see your mouse from the top plane. Create a new sketch:

![tut_13](https://cdn.hackclub.com/01a2b4a2-3f0d-7200-a926-5ffe264e0a12/df1eab2d4eee911b8ad0de37eedbcf8161cd5f50_tut_13.webp)

Finish your sketch and remove to create a through hole:

![tut_14](https://cdn.hackclub.com/01a2b4a2-496c-7137-a8e0-80f87061f363/42758237a19e1e219417e76ff2ec30e98813bcc9_tut_14.webp)

Using the plane tool in plane point mode, create a new plane at the center of the wheel:

![tut_17](https://cdn.hackclub.com/01a2b4a2-52be-73b2-b403-1da45bca2685/469c9189090297e2af3e2905aea24d41fb95fa69_tut_17.webp)

Start a new sketch on the new plane. Set your view as transparent:

![tut_36](https://cdn.hackclub.com/01a2b4a2-5d07-7903-94f6-a0cd5a589d67/05a94f097859af1c1df6c7a2b01b62aa03404e1d_tut_36.webp)
![tut_38](https://cdn.hackclub.com/01a2b4a2-66c5-7209-b8c5-89cb51d56c38/528b19efb97da36a151d7b308e94a9a8945ef4ac_tut_38.webp)

Draw a wedge that can press down on the buttons:

![tut_18](https://cdn.hackclub.com/01a2b4a2-6ebe-755f-a436-25a5e427e26b/14a197806dae10ada5fca089f919db0ac409f977_tut_18.webp)

Extrude symmetrically by ~44mm to cover the buttons:

![tut_19](https://cdn.hackclub.com/01a2b4a2-771a-70a4-b19d-0d3f07d0a6e1/2ef9058b222e7aa51254e32d23ab7d000633a849_tut_19.webp)

Remove symmetrically by ~26mm:

![tut_20](https://cdn.hackclub.com/01a2b4a2-80b1-715b-a077-198610d53a6e/106e2d6cbb3abbb1d3129140a3f98ea5d7c5b469_tut_20.webp)

Ensure your wedges are within the yellow area:

![tut_47](https://cdn.hackclub.com/01a2b4a2-8979-7e9a-bb34-187bafb0e0c3/d566262b7a10281df443e2f6ddf5672fad80318a_tut_47.webp)

## Clicker holes and base

Flip to the bottom of your mouse:

![tut_22](https://cdn.hackclub.com/01a2b4a2-93e4-74d6-8fba-9a1904b37a63/1d285a0405c6a08ea8790a41f459d996b7d25b3f_tut_22.webp)

Start a new sketch on the top face for the clickers. Remove to form a through hole:

![tut_23](https://cdn.hackclub.com/01a2b4a2-9ddf-7f01-8530-074d965531ab/81cc6b77eccc9b94e6a06a2d053d3c9d4bf7d1b9_tut_23.webp)
![tut_24](https://cdn.hackclub.com/01a2b4a2-a799-778b-8d37-29e70c1f9c04/0f2399bdd019773346377d42ce45c27ab95cb467_tut_24.webp)

Go to the bottom and extrude the base by 2mm:

![tut_27](https://cdn.hackclub.com/01a2b4a2-b2c1-7c7a-96b1-9f484bf333fc/7c4a148f644971a1dc8270963e9a499f8a815856_tut_27.webp)

Hide the base to see the result:

![tut_25](https://cdn.hackclub.com/01a2b4a2-bc61-7ec2-b614-ad360a9fcae7/f967f9ba2b953b0eaa785e18c6fee3946214bf6a_tut_25.webp)

Fillet edges by 0.5mm:

![tut_28](https://cdn.hackclub.com/01a2b4a2-c4ea-7222-94fe-fa24026ed59a/24bef7303320420e5728896b5fae08c82bbc1257_tut_28.webp)

## Supports and screw holes

Go to the side view and set transparent mode:

![tut_48](https://cdn.hackclub.com/01a2b4a2-cebe-7197-8fe5-d05ed9381158/116b6153fb615dfe78d76c00f225623fd8f1aff9_tut_48.webp)

Start a new sketch supporting the top of the base:

![tut_49](https://cdn.hackclub.com/01a2b4a2-d6b4-7b1d-b5dd-d4adc33be2c3/209ecfc28b3850ba9f97421b19990bd944602c82_tut_49.webp)

Extrude by ~40mm:

![tut_50](https://cdn.hackclub.com/01a2b4a2-e21f-79ea-8252-7ccba4aa6b54/50c98899afa80dfc78d5c316aed42f7818fe617e_tut_50.webp)

Go to the bottom and create screw holes. Remove by 2mm:

![tut_51](https://cdn.hackclub.com/01a2b4a2-ec79-79b5-be22-043ccc2c2db8/a972b77ed345ce51c51752629006cdd473c2c46a_tut_51.webp)
![tut_52](https://cdn.hackclub.com/01a2b4a2-f88d-74c2-bdcb-4a322b42a009/d38399d163be3886aedd6c761e7b42cf9e545eae_tut_52.webp)

Add a space to grab the base after inserting it:

![tut_42](https://cdn.hackclub.com/01a2b4a3-01ad-775c-90f4-e60ccfe5ffbd/b36f0b5d3003d532fa6645f2cbe428012ee105b6_tut_42.webp)
![tut_43](https://cdn.hackclub.com/01a2b4a3-0d23-72de-8eb2-775e732f58ab/ab83a2a7be77205749385fb6e957b7b36febcd81_tut_43.webp)

Create a new sketch on the bottom face:

![tut_44](https://cdn.hackclub.com/01a2b4a3-186d-7020-92eb-128aa3e8c27e/780b444f2015b313839ba1d49004e4aab6e9da83_tut_44.webp)

Extrude by 2mm:

![tut_45](https://cdn.hackclub.com/01a2b4a3-2367-74fa-9478-217aee6f8470/4023b1717e6d0583b82837ced0ac10e663452edb_tut_45.webp)

---

## Wrap up

Yippee! Thanks for getting through the tutorial :D  

Before submitting, review your design for possible issues (intersecting parts, disconnected parts, impossible overhangs, etc.).  

Questions? Reach out to @idksarah in [#squeak on Slack](https://hackclub.slack.com/archives/C094458MVMX).
