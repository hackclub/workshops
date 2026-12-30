---
title: "Draw animated stripes with Verilog"
description: "Write your first Verilog module and draw moving colour stripes on a simulated VGA screen."
type: guide
authors:
  - { name: "Charlie Nicholson", github: "crnicholson" }
source: "https://github.com/hackclub/bitstream/blob/main/website/app/tutorials/stripes/page.tsx"
topics: [Hardware, Software]
languages: ["Verilog"]
ysws: bitstream
difficulty: beginner
time: "45 minutes"
finish: false
changed: improved
---

You need no chip and no parts for this guide, because everything runs in your browser. You write Verilog, the language that describes chips, and see the picture that your chip would send to a screen.

![The editor with the Verilog code on the left and coloured stripes under VGA Output on the right](https://cdn.hackclub.com/01a2c693-39df-7953-a91a-fda0087c0a62/editor.png)

Follow along in the [Bitstream editor](https://editor.bitstream.hackclub.com/), a browser editor that simulates VGA output. It already has the `hvsync_generator` module used below, in its own tab.

Choose **New Blank Project** in the menu at the top and write the code in `project.v`, step by step. The editor shows errors until the module is complete, so don't worry about them before step 25.

## Step 1: Add the Default Nettype Directive

Think of this as enabling 'strict mode' for hardware design. In regular programming, if you use a variable without declaring it, the compiler gives you an error. In Verilog, by default, undeclared wires become 1-bit wires, which can hide bugs. This directive makes undeclared wires cause errors instead, helping you catch typos early. The backtick (`` ` ``) tells Verilog this is a compiler directive, not regular code.

```verilog
`default_nettype none
```

**What is Verilog?**

- Verilog is a programming language for describing digital circuits (like FPGA chips)
- Unlike regular programming, Verilog describes hardware that runs in parallel
- `` `default_nettype none ``: This line catches typos by making undeclared wires cause errors
- Think of it like 'strict mode' in other programming languages - it helps prevent bugs

## Step 2: Declare the Module Name and Start Parameters

In Verilog, everything lives inside a 'module' - think of it like a class in object-oriented programming, or a function that describes a piece of hardware. Our module is called 'tt_um_vga_example' (tt = TinyTapeout, um = user module, vga_example = what it does). The opening parenthesis starts our 'pin list' - like the parameters of a function, but these are physical connections to the outside world.

```verilog
module tt_um_vga_example(
```

**What is a Module?**

- A module in Verilog is like a function in other languages - a reusable block of code
- Every Verilog design starts with 'module' followed by a name
- The parentheses after the name will contain our 'pins' (inputs and outputs)
- Think of a module like a chip - it has pins you can connect wires to

## Step 3: Add the User Input Pins

Here we define our first set of physical pins. 'input wire [7:0]' means '8 input pins' (bits 0 through 7). Think of ui_in like 8 light switches that someone outside our chip can flip on or off. We can read these switches in our design, but we can't control them. The comment // explains what these pins are for - always comment your code! Even though we won't use these pins in our graphics example, they're part of the TinyTapeout standard.

```verilog
  input  wire [7:0] ui_in,    // Dedicated inputs
```

**Understanding Input Pins**

- input wire [7:0]: This means 8 input pins (numbered 0 to 7)
- Wire: A connection that carries electrical signals (like a copper wire)
- ui_in: 'User Input' - these are pins where users can connect buttons or switches
- Comments (// text): Explain what each line does, just like in other programming languages

## Step 4: Add the User Output Pins

Now we add our output pins - this is where our VGA video signal will come from! 'output wire [7:0]' means '8 output pins' that our design controls. Think of uo_out like 8 light bulbs that we can turn on or off. These 8 bits will carry our video information: sync signals and color data. The monitor will read these signals to know what to display on screen.

```verilog
  output wire [7:0] uo_out,   // Dedicated outputs
```

**Understanding Output Pins**

- output wire [7:0]: These are 8 pins that send signals OUT of our design
- uo_out: 'User Output' - this is where our VGA video signal will come from
- Each of these 8 bits will carry different parts of our video signal
- Think of outputs like the results your program produces

## Step 5: Add Bidirectional Input Pins

Bidirectional pins are like two-way streets - they can carry traffic in either direction, but not both at the same time. These pins can be either inputs OR outputs, depending on how we configure them. Right now we're looking at the 'input' side - if these pins are set to input mode, this is where we read the incoming signals. Think of it like a phone line - you can either talk or listen, and you switch between modes.

```verilog
  input  wire [7:0] uio_in,   // IOs: Input path
```

**Bidirectional Pins (Part 1)**

- uio_in: 'User Input/Output Input path' - pins that can be inputs OR outputs
- Bidirectional means the pin can send OR receive signals
- We're looking at the INPUT side here - what signals come INTO these pins
- Like a two-way street - traffic can go both directions

## Step 6: Add Bidirectional Output Pins

This is the 'output' side of those same bidirectional pins we just defined. When a bidirectional pin is configured as an output, the value it sends out comes from here. It's like having a switch that determines whether the pin listens (input mode) or talks (output mode). For our VGA project, we'll set these to 0 because we don't need to send any signals out through these particular pins.

```verilog
  output wire [7:0] uio_out,  // IOs: Output path
```

**Bidirectional Pins (Part 2)**

- uio_out: This is the OUTPUT side of those same bidirectional pins
- When these pins are set to output mode, this is what they'll send out
- We won't use these as outputs, so we'll set them to 0
- Setting unused outputs to 0 prevents random electrical noise

## Step 7: Add Bidirectional Enable Control

This is the control switch for those bidirectional pins! For each of the 8 pins, a 0 means 'input mode' and a 1 means 'output mode'. Think of it like a railway switch that determines which direction the train (electrical signal) can go. Since we don't need to send any signals out through these pins in our design, we'll set all 8 bits to 0 (all input mode).

```verilog
  output wire [7:0] uio_oe,   // IOs: Enable path (active high: 0=input, 1=output)
```

**Pin Direction Control**

- uio_oe: 'Output Enable' - controls whether each bidirectional pin is input or output
- 0 = input mode, 1 = output mode for each pin
- Since we don't need to output anything on these pins, we'll set all to 0
- This is like a switch that determines which direction the pin works

## Step 8: Add the Enable Signal

The 'ena' signal is like a master power switch for our design. It's always 1 (on) when the chip has power and is ready to work. Some complex designs check this signal before doing anything, but our simple graphics example doesn't need to worry about it. Think of it like the power LED on your computer - it tells you the system is ready, but you don't need to check it constantly.

```verilog
  input  wire       ena,      // always 1 when the design is powered, so you can ignore it
```

**Power and Enable Signals**

- ena: 'Enable' signal - tells us when our design has power and should work
- This is always 1 (true) when the chip is powered on
- For simple designs like ours, we can ignore this signal
- Think of it like a power indicator light on your computer

## Step 9: Add the Clock Signal

The clock is the heartbeat of digital design! Every digital system needs precise timing, and the clock provides it. Imagine a marching band - everyone needs to step in time with the drum beat. In our circuit, the clock is that drum beat. For VGA graphics, we need a 25MHz clock (25 million beats per second!) to generate the precise timing that monitors expect. All our changes will happen synchronized to this clock signal.

```verilog
  input  wire       clk,      // clock
```

**The Clock Signal**

- clk: 'Clock' - the heartbeat of our digital design
- Every digital circuit needs a clock to synchronize when things happen
- For VGA graphics, this runs at 25 MHz (25 million beats per second!)
- Like a metronome for musicians - it keeps everything in perfect timing

## Step 10: Add Reset and Close Module Declaration

Reset is like the restart button on your computer - it puts everything back to a known starting state. 'rst_n' is 'active low', which means 0 = reset (like an emergency stop button that stops when pressed), and 1 = normal operation. The closing parenthesis and the semicolon end the pin list. Everything you write after it describes the circuit.

```verilog
  input  wire       rst_n     // reset_n - low to reset
);
```

**Reset Signal**

- rst_n: 'Reset (active low)' - puts our design back to a known starting state
- 'Active low' means 0 = reset, 1 = normal operation
- When you restart a computer, this is like the reset button
- The `);` ends the pin list, and the module body starts after it

## Step 11: Declare VGA Sync Signals

Now we start building our VGA system! VGA (Video Graphics Array) is a standard way computers talk to monitors. Every monitor needs to know when to start drawing a new line of pixels (hsync = horizontal sync) and when to start a new frame (vsync = vertical sync). Think of it like reading a book - hsync is like reaching the end of a line and moving to the next line, vsync is like finishing a page and flipping to the next page. We declare these as 'wire' because they're just connections between different parts of our circuit.

```verilog
  // VGA signals
  wire hsync;
  wire vsync;
```

**What is VGA?**

- VGA: Video Graphics Array - a standard way to send video to monitors
- hsync: Horizontal sync - tells the monitor 'start a new line of pixels'
- vsync: Vertical sync - tells the monitor 'start a new frame'
- wire: Declares connections between different parts of our circuit

## Step 12: Declare RGB Color Signals

Now we add color! Computer monitors create all colors by mixing Red, Green, and Blue light (just like how mixing paint colors works, but with light). Each color channel has 2 bits, meaning we can have 4 different intensities: 00 (off), 01 (dim), 10 (medium), 11 (bright). With 3 colors × 4 intensities each = 64 total possible colors! This might seem limited compared to modern displays, but it's plenty for creating beautiful retro-style graphics.

```verilog
  wire [1:0] R;
  wire [1:0] G;
  wire [1:0] B;
```

**Understanding Color in Digital Graphics**

- R, G, B: Red, Green, Blue color channels (the primary colors of light)
- [1:0]: Each color has 2 bits, giving 4 possible intensities (00, 01, 10, 11)
- By mixing different intensities of R, G, B we can make different colors
- 2 bits per color × 3 colors = 6 bits total = 64 possible colors

## Step 13: Add Video Active and Pixel Position Signals

These signals tell us exactly what's happening on the screen right now. 'video_active' is like a flag that says 'we're currently drawing visible pixels' (as opposed to the invisible blanking periods between lines and frames). 'pix_x' and 'pix_y' are like coordinates on a map - they tell us exactly which pixel we're drawing right now. pix_x goes from 0 to 639 (640 pixels wide), pix_y goes from 0 to 479 (480 pixels tall). [9:0] means 10 bits, which can count from 0 to 1023 - plenty for our 640×480 resolution.

```verilog
  wire video_active;
  wire [9:0] pix_x;
  wire [9:0] pix_y;
```

**Screen Coordinates and Timing**

- video_active: A signal that's 1 when we're drawing visible pixels, 0 during sync periods
- pix_x, pix_y: The current pixel coordinates on screen (like X,Y on a graph)
- [9:0]: 10 bits can count from 0 to 1023, enough for 640×480 resolution
- Think of the screen like graph paper - pix_x is columns, pix_y is rows

## Step 14: Add Sound Signal (Unused)

Many retro gaming systems and graphics chips included both video and audio capabilities on the same chip. We're declaring a 'sound' signal here to keep our design compatible with other examples that might use audio, but we won't actually use it in this graphics-only tutorial. Think of it like having a USB port on your computer that you're not currently using - it's there if you need it later, but doesn't hurt anything to leave it unused.

```verilog
  wire sound;
```

**Audio (Not Used Here)**

- sound: A signal for audio output (we won't use this in our graphics example)
- Many retro gaming systems combined video and audio on the same chip
- Declaring it here keeps our design compatible with other examples
- You could add beeps and boops to your graphics later!

## Step 15: Connect VGA Signals to Output Pins

This is where we connect our internal VGA signals to the actual physical pins! The TinyVGA PMOD (a small circuit board) expects our 8 output bits in a very specific order. We use curly braces {} to 'concatenate' (join) all our individual 1-bit signals into one 8-bit bundle. It's like packing a suitcase - everything has to go in the right place or it won't work. The order is: hsync, B[0], G[0], R[0], vsync, B[1], G[1], R[1]. This specific arrangement matches what the TinyVGA hardware expects.

```verilog
  // TinyVGA PMOD
  assign uo_out = {hsync, B[0], G[0], R[0], vsync, B[1], G[1], R[1]};
```

**Connecting Our Signals to Physical Pins**

- assign: Connects one signal to another (like connecting wires)
- {}: Curly braces concatenate (join) multiple single bits into one multi-bit signal
- TinyVGA PMOD: A small circuit board that converts our signals to VGA
- This specific order is required by the hardware - like a specific plug type

## Step 16: Set Unused Bidirectional Outputs to Zero

Good hardware design practice: always define what unused pins should do! Since we're not using the bidirectional pins as outputs in our design, we explicitly set them all to 0. This prevents 'floating' signals that could cause electrical noise or unpredictable behavior. Think of it like turning off all the lights in rooms you're not using - it prevents confusion and saves power. 'assign' creates a permanent connection, like soldering a wire.

```verilog
  // Unused outputs assigned to 0.
  assign uio_out = 0;
```

**Cleaning Up Unused Outputs**

- assign uio_out = 0: Sets all 8 bidirectional output pins to 0 (off)
- Unused pins should always be set to a known value (usually 0)
- Leaving pins unconnected can cause random electrical noise
- Good practice: always define what unused pins should do

## Step 17: Set Bidirectional Enable to Input Mode

Remember those bidirectional pins that can be either inputs or outputs? This line sets the direction control for all 8 pins to 'input mode' (0 = input, 1 = output). Since our VGA design doesn't need to send any signals out through these pins, we configure them all as inputs. It's like setting a bunch of walkie-talkies to 'receive only' mode. This prevents any accidental conflicts if other parts of the system try to use these pins.

```verilog
  assign uio_oe  = 0;
```

**Setting Pin Directions**

- assign uio_oe = 0: Sets all bidirectional pins to input mode
- Remember: 0 = input, 1 = output for each pin
- Since we don't need these pins as outputs, we make them all inputs
- This prevents accidental conflicts if something else tries to use these pins

## Step 18: Suppress Unused Signal Warnings

When you compile Verilog code, the tools are very helpful and warn you about signals you declared but never used. However, in our case, we intentionally don't use ena, ui_in, and uio_in - they're part of the TinyTapeout interface but not needed for our graphics. This line tells the compiler 'yes, we know these exist, and yes, we're intentionally not using them.' The & operator performs a logical AND on all the bits, and assigning the result to _unused_ok satisfies the compiler without affecting our circuit.

```verilog
  // Suppress unused signals warning
  wire _unused_ok = &{ena, ui_in, uio_in};
```

**Silencing Compiler Warnings**

- _unused_ok: A signal to tell the compiler 'we know these inputs aren't used'
- &{}: The & operator ANDs all bits together - this uses the signals without doing anything
- Prevents annoying warning messages about unused inputs
- Like telling a linter 'yes, I know this variable isn't used, that's intentional'

## Step 19: Declare the Animation Counter

Now we add memory to our design! Unlike 'wire' which just connects things, 'reg' actually stores data - like a variable in software programming. Our counter will store a number that increases every frame, creating animation. [9:0] means it's 10 bits wide, so it can count from 0 to 1023. When it reaches 1023, it wraps back to 0 and starts over, creating a continuous cycle. This counter will be the key to making our stripes move across the screen!

```verilog
  reg [9:0] counter;
```

**What is a Register?**

- reg: Creates a storage element that can remember values (like a variable)
- counter: Will count up each frame to create animation
- [9:0]: 10 bits can store values from 0 to 1023
- Unlike 'wire' which just connects things, 'reg' actually stores data

## Step 20: Instantiate the VGA Timing Generator

This is like importing a library in software programming! We're using a pre-built module called 'hvsync_generator' that someone else wrote to handle all the complex VGA timing. Creating VGA sync signals from scratch is quite complex (involves precise timing for blanking periods, sync pulses, etc.), so we use this ready-made solution. The syntax (.clk(clk)) means 'connect our clk signal to the module's clk input'. It's like plugging cables between components - we're wiring up our signals to the timing generator's inputs and outputs.

```verilog
  hvsync_generator hvsync_gen(
    .clk(clk),
    .reset(~rst_n),
    .hsync(hsync),
    .vsync(vsync),
    .display_on(video_active),
    .hpos(pix_x),
    .vpos(pix_y)
  );
```

**Using Pre-Built Modules**

- hvsync_generator: A pre-written module that handles complex VGA timing
- Module instantiation: Using someone else's code in your design
- (.clk(clk)): Connects our clk signal to the module's clk input
- Like importing a library in other programming languages

## Step 21: Create the Moving X Coordinate

Here's where the animation magic begins! We create a new signal called 'moving_x' that combines the current pixel X position with our animation counter. Think of it like this: if we're drawing pixel 100 and our counter is 5, then moving_x = 105. As the counter increases each frame (6, 7, 8...), moving_x becomes 106, 107, 108... This effectively shifts our entire pattern to the right, creating smooth horizontal movement. It's like a conveyor belt - everything moves together at the same speed.

```verilog
  wire [9:0] moving_x = pix_x + counter;
```

**Creating Movement with Math**

- moving_x = pix_x + counter: Adds our animation counter to the X coordinate
- As counter increases each frame, the pattern shifts horizontally
- This is the secret to animation: changing the math each frame
- Like a conveyor belt - everything moves the same amount each frame

## Step 22: Generate the Red Color Pattern

Now we create our first color pattern! This line uses bit manipulation to create stripes. moving_x[5] means 'bit number 5' of moving_x. Since bit 5 represents 32 (2^5 = 32), it changes from 0 to 1 every 32 pixels, creating stripes 32 pixels wide. pix_y[2] creates horizontal lines every 4 rows. The ? : operator is like an if-else: 'if video_active is true, use the pattern; otherwise use black (2'b00)'. The {} braces combine the two bits into a 2-bit color value, giving us different red intensities.

```verilog
  assign R = video_active ? {moving_x[5], pix_y[2]} : 2'b00;
```

**Understanding Bit Manipulation for Patterns**

- moving_x[5]: Takes bit number 5 from moving_x (bits are numbered 0,1,2,3,4,5...)
- Bit 5 changes every 32 pixels (2^5 = 32), creating 32-pixel wide stripes
- video_active ? pattern : 2'b00: If drawing pixels, use pattern; if not, use black
- 2'b00: A 2-bit binary number set to 00 (means 'no color')

## Step 23: Generate the Green Color Pattern

Green gets a similar treatment, but we use bit 6 instead of bit 5. Since 2^6 = 64, green stripes are 64 pixels wide - exactly twice as wide as red! This creates an interesting overlapping pattern where red and green stripes have different frequencies, like two musical notes played together creating harmony. The pattern becomes more complex and visually interesting because the red and green stripes go in and out of sync as they move across the screen.

```verilog
  assign G = video_active ? {moving_x[6], pix_y[2]} : 2'b00;
```

**Different Bits Create Different Patterns**

- moving_x[6]: Bit 6 creates 64-pixel wide stripes (2^6 = 64)
- Each higher bit number doubles the stripe width
- Green stripes are wider than red stripes, creating overlapping patterns
- Like playing different musical notes together to create harmony

## Step 24: Generate the Blue Color Pattern

Blue uses the largest bit (bit 7, which represents 128), creating the widest vertical stripes at 128 pixels each. But notice we also use pix_y[5] instead of pix_y[2] - this creates horizontal bands every 32 rows instead of every 4 rows. So blue has both wider vertical stripes AND wider horizontal bands, giving it a completely different visual texture from red and green. The three colors now create a complex, layered pattern that shifts and morphs as it moves across the screen!

```verilog
  assign B = video_active ? {moving_x[7], pix_y[5]} : 2'b00;
```

**Complex Patterns with Y Coordinates**

- moving_x[7]: Creates 128-pixel wide vertical stripes
- pix_y[5]: Creates horizontal bands every 32 rows
- Combining X and Y coordinates creates checkerboard-like effects
- Blue uses different Y pattern than red/green, creating unique visual texture

## Step 25: Add the Counter Update Logic

Finally, we bring it all to life! This 'always' block is like a loop that runs every time vsync goes from 0 to 1 (the start of each new video frame). 'posedge' means 'positive edge' - the moment when a signal changes from low to high. Since VGA runs at about 60 frames per second, this code runs 60 times per second. If reset is pressed (~rst_n is true), we set counter to 0. Otherwise, we add 1 to counter. This makes our pattern move 1 pixel to the right every frame, creating smooth 60-pixels-per-second animation!

```verilog
  always @(posedge vsync) begin
    if (~rst_n) begin
      counter <= 0;
    end else begin
      counter <= counter + 1;
    end
  end

endmodule
```

**Counting frames and closing the module**

- `always @(posedge vsync)`: Runs once at the start of each new frame
- `<=`: Stores a new value in a register. Inside an `always` block like this one, use `<=` and not `=`
- `begin` and `end`: Group lines together, like { and } in other languages
- `endmodule`: Closes the module you opened in step 2. Everything between `module` and `endmodule` is your circuit

## Test it

When the last line is in, the stripes appear on the right and move sideways. If they don't, compare your code with the finished file below.

![Red, green, blue and white vertical stripes with thin dark lines across them](https://cdn.hackclub.com/01a2c693-3a80-77c8-be74-4f2689181b3a/stripes.png)

Now change something and see what happens:

- Swap the bits, like `moving_x[4]` instead of `moving_x[5]`, to make the stripes thinner.
- Use `counter + 2` to make them move faster.
- Use `pix_x - counter` in step 21 to send them the other way.

## The finished file

```verilog
`default_nettype none

module tt_um_vga_example(
  input  wire [7:0] ui_in,    // Dedicated inputs
  output wire [7:0] uo_out,   // Dedicated outputs
  input  wire [7:0] uio_in,   // IOs: Input path
  output wire [7:0] uio_out,  // IOs: Output path
  output wire [7:0] uio_oe,   // IOs: Enable path (active high: 0=input, 1=output)
  input  wire       ena,      // always 1 when the design is powered, so you can ignore it
  input  wire       clk,      // clock
  input  wire       rst_n     // reset_n - low to reset
);

  // VGA signals
  wire hsync;
  wire vsync;
  wire [1:0] R;
  wire [1:0] G;
  wire [1:0] B;
  wire video_active;
  wire [9:0] pix_x;
  wire [9:0] pix_y;
  wire sound;

  // TinyVGA PMOD
  assign uo_out = {hsync, B[0], G[0], R[0], vsync, B[1], G[1], R[1]};

  // Unused outputs assigned to 0.
  assign uio_out = 0;
  assign uio_oe  = 0;

  // Suppress unused signals warning
  wire _unused_ok = &{ena, ui_in, uio_in};

  reg [9:0] counter;

  hvsync_generator hvsync_gen(
    .clk(clk),
    .reset(~rst_n),
    .hsync(hsync),
    .vsync(vsync),
    .display_on(video_active),
    .hpos(pix_x),
    .vpos(pix_y)
  );
  
  wire [9:0] moving_x = pix_x + counter;

  assign R = video_active ? {moving_x[5], pix_y[2]} : 2'b00;
  assign G = video_active ? {moving_x[6], pix_y[2]} : 2'b00;
  assign B = video_active ? {moving_x[7], pix_y[5]} : 2'b00;
  
  always @(posedge vsync) begin
    if (~rst_n) begin
      counter <= 0;
    end else begin
      counter <= counter + 1;
    end
  end
  
endmodule
```
