---
title: "Make a bootloader"
description: "Boot your own 512 byte program in QEMU, then learn how to load more than one sector."
type: guide
authors:
  - { name: "Jackson" }
source: "https://github.com/Choccy-vr/Boot-Web/blob/main/content/guides/from-scratch/bootloader.mdx"
topics: [Software]
category: "How computers work"
order: 21
languages: ["Assembly"]
ysws: boot
difficulty: advanced
time: "2 hours"
finish: false
imported: true
changed: improved
thumbnail: "https://cdn.hackclub.com/01a2cd3c-c6e5-7805-be7c-ea5f014c4772/bootos-make-a-bootloader.png"
---

> **Disclaimer:** This guide is meant for people with very little experience. This isn't telling you how exactly to make a bootloader, it is teaching you the concepts associated. If you follow along and have a curious mind, this will not just teach you how to make a bootloader, but extremely important concepts in osdev.

# Part 1 - Make it boot!

Before we even learn how computers work, what a bootloader is, or what assembly looks like, we are going to make something boot on a computer!

## Step 1 - Make a boot sector:

Use an empty folder and a Linux terminal with NASM, QEMU for x86 and `dd` installed. Check with `nasm -v` and `qemu-system-x86_64 --version`. We'll use QEMU's legacy BIOS and regular files for the disks.

Make a file, `boot.asm`, and inside it include the following, word for word:

```asm
[org 0x7c00]

mov bh, 0      ; display page 0
mov ah, 0x0e
mov al, 'H'
int 0x10

jmp $

times 510-($-$$) db 0
dw 0xaa55
```

This is short, but quite confusing and intimidating. Please don't worry about not understanding it, it is quite quick to learn!

## Step 2 - Build it:

We have our code now, but we need to get it into a format that can be run on a computer.

First, run:

```bash
nasm -f bin boot.asm -o boot.bin
```

This will build our boot sector. That's it!

Now we can run it with

```bash
qemu-system-x86_64 -drive format=raw,file=boot.bin
```

If everything goes well, we should see a black screen, with the letter `H` sitting alone.

Congrats! You just told a CPU to do something directly, right after booting up!

This is OS development.

## Step 3 - Woah, Woah, WOAH. What did we just make?

Now that we have our running example, lets talk about what just happened.

### `[org 0x7c00]`

The BIOS loads the first sector into memory at `0x7c00`. `org` tells NASM to calculate addresses as if the code starts there. The BIOS does the loading.

### `mov ah, 0x0e`, `mov al, 'H'`

To understand this, we need a little explanation of what `mov` is first:

The way I like to think of `mov` is "fill this location with this", so in this case `0x0e` is getting copied to the `ah` register, and `H` is getting copied to the `al` register.

Registers are fast storage locations in the CPU. They get used constantly in ASM. Think of them like the variables you are used to in other languages. The cool thing about these registers is they often have special uses, so the BIOS can check them to dictate how it behaves.

Going back to the example here, (`mov ah, 0x0e`), we are using the ah register.

`ax` is a 16-bit register. `ah` is its high byte and `al` is its low byte. With `ah = 0x0e` and `al = 0x48` (the ASCII code for `H`), `ax` holds `0x0e48`. The BIOS video service uses `ah` to select the teletype function, `al` for the character and `bh` for the display page. We use page zero.

### `int 0x10`

`int 0x10` hands control to the BIOS video service. Here's how this service works.

- read `ah` to determine what action the programmer is calling
- read relevant registers to source data to perform said task
- perform actions (in this case, printing a character to the screen)

As you can see, assembly has a pretty steep learning curve. I'd say osdev as a whole is probably the most documentation intensive application of programming, but don't worry, most of the time non-bootloader code will be written in a higher level language, like C or Rust, and we can abstract the code away from having to manage all of these registers and doing all of the interrupts and things directly.

### `jmp $`

This is a fairly simple instruction, as `$` just means the current instruction address, so it is telling it to continuously jump to the current address, which runs `jmp $` again, infinitely spinning. This way, you have time to read the character we print, and it keeps the CPU busy so it doesn't keep moving down the memory looking for stuff to read, even when none exists.

```asm
times 510-($-$$) db 0
dw 0xaa55
```

These instructions are quite complicated, and to understand them we must first understand how the CPU determines a proper boot sector. In order to boot, the boot sector must meet 2 criteria:

- it must be 512 bytes in size
  This is why we pad the bootloader with 0s after the code.
  We do this through `(times 510-($-$$) db 0`, but this is super complicated, so let me break it down real quick. I think it is pretty self explanatory that `times n db 0` would fill n bytes with 0s, and `$` is the current position, and `$$` is the start of the current section. This means that we end up padding the rest of the file with zeros, leaving two spaces for the next requirement)

- it must end in 55 AA
  `dw 0xaa55` this writes the signature in little endian, which just flips it, adding `55 AA` to the end of the file.

That's it! I know it is still pretty confusing, but if we were to run this on a live pc, we would be directly telling the cpu what to do! Of course, this 512 byte limit is very strict, so now we will improve it!

# Part 2 - Loading more than 512 bytes

Currently, we only have the space for one boot sector, and were we to try and do anything we would find that this limit gets tight very quickly. Real bootloaders load code from a disk, and we are going to take the first step towards this goal by printing some more text, and then loading the next sector from the disk.

(Advanced note: we will stay in 16 bit real mode for now)

---

Lets create a new asm file, `stage2.asm`. Inside it, lets write some more code:

```asm
[org 0x7e00]

mov bh, 0      ; display page 0
mov ah, 0x0e
mov al, 'S'
int 0x10
mov al, '2'
int 0x10

jmp $
```

This has a good bit in common with our previous example, and I bet with a little bit of thought, we can figure out what this does! The main thing different in this example is the origin, `0x7e00`. If you remember, the BIOS loads the boot sector at `0x7c00`, so we choose to put the code at `0x7e00` so they don't overlap.

Now, lets build our stage 2. This command is pretty much the same as the first one, just with different file names:

```bash
nasm -f bin stage2.asm -o stage2.bin
```

Now we have a "payload" of sorts to run, but we need to figure out how to load it into memory in the first place. Thankfully, the BIOS disk interrupt makes this quite easy, if not a little boilerplate-heavy.

Now, return to your `boot.asm`, and replace the current code with this:

```asm
[org 0x7c00]

mov bh, 0      ; display page 0
mov ah, 0x0e
mov al, 'B'
int 0x10

xor ax, ax
mov es, ax
mov bx, 0x7e00

mov ah, 0x02
mov al, 1
mov ch, 0
mov cl, 2
mov dh, 0
mov dl, 0x80
int 0x13

jc disk_error

jmp 0x0000:0x7e00

disk_error:
    mov bh, 0
    mov ah, 0x0e
    mov al, 'E'
    int 0x10
    jmp $

times 510-($-$$) db 0
dw 0xaa55
```

Quite frankly, there is a lot to cover here, and I think the best way is to work from what we already know. We first can recognize a few parts here from the previous examples:

- We set the offset to `0x7c00`
- We print the letter `B`
- We move some stuff and call an interrupt (`0x13`)
- We jump
- We pad the file with zeros and end with the signature `55 AA`.

Try looking up [BIOS disk read in Ralf Brown's Interrupt List](https://www.ctyme.com/intr/rb-0607.htm) before you read the table below. Can you work out what goes in each register?

The BIOS reads the sector into `ES:BX`. We use `xor ax, ax` to make `ax` zero and copy it to `es`. With `bx` set to `0x7e00`, that gives us `0000:7e00`, the address where we want the second stage.

**Input**

| Register | Value         | Meaning                                                                                                                                                              |
| -------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AH`     | 0x02          | Which action do we take when an interrupt is called?                                                                                                                 |
| `AL`     | 1             | How many sectors (512 bytes) do we want to read?                                                                                                                     |
| `CH`     | 0             | The lower 8 bits of the cylinder number (don't worry about this for now)                                                                                             |
| `CL`     | 2             | The bits at 0-5 (basically 1-63) makes up the sector number, and the higher 2 bits make up the high 2 bits of the cylinder number (for hard drives, works with `CH`) |
| `DH`     | 0             | Select head zero for this disk read.                                                  |
| DL       | 0x80          | This is the drive number. `0x00-0x7f` is for floppy drives, and `0x80-...` is for hard drives, so `0x80` is the first one.                                           |
| ES:BX    | 0x0000:0x7e00 | This is the location to place the data in memory. The offset (`BX`) is the important one for now.                                                                    |

Next, if we look at the above [function table](https://www.ctyme.com/intr/rb-0607.htm), we see that `ah`, like in the printing example, dictates what the interrupt does. We want to read from the drive, so we use [`AH = 0x02`](https://www.ctyme.com/intr/rb-0607.htm) to set the "mode". Then, if we scroll down we see that the operation of calling `int 0x13` when `AH` is `0x02` is **Read Sectors From Drive**. This page includes the parameters and results from this function, so we can determine that we need to set `al`, or the sectors to read count to `1`, the cylinder (`CH`) to `0`, the sector number (`CL`) to `2`, the head (`DH`) to `0`, and the drive (`DL`) to 0x80.

Then, finally, once we've finally set all of this, we can call the interrupt 0x13 with `int 0x13`.

Now, we run into something new: `jc`. Assembly, unfortunately, doesn't use the if - else structure. Instead, compare operations and some interrupts (including `0x13`) use flags based on the result of said operations, and then we use conditional jumps, like `jc` to act upon the results. In this case, `jc` looks at `CF`, the carry flag, which as per the output section of the function table above, is set to true on error, and false if no error. In this case, if `CF` is true, we jump to the `disk_error` label, and run from there, printing the letter `E` and looping infinitely. If `CF` is false, though, (meaning that we moved the code without error) we continue down the code to an unconditional jump, which jumps to where we have loaded code to memory.

Now that we (hopefully, I'm sorry if I didn't explain it well enough!) understand the code, we need to compile it so that they are linked. Doing this on Linux is actually quite easy! Simply recompile the `boot.asm` with

```bash
nasm -f bin boot.asm -o boot.bin
```

Now, we have the two binaries, `boot.bin`, or the entry point, and `stage2.bin` which is the "payload" or the second part of the flow for this binary.

There are a few ways we can do this, but for now lets just create a little ten sector drive with:

```bash
dd if=/dev/zero of=disk.img bs=512 count=10
```

This makes a "drive", I'm sure you've encountered this file, especially if you use Linux, but right now it is just reserved space, ie: there is nothing in it! We need to place our code into the correct place on the "drive" we made. If we recall, the bootloader is at the location, `0x7c00` and the second part is at the location `0x7e00`, or right after the bootloader. The correct way to arrange the drive, then would be to place the bootloader in the first 512 bytes, and then the payload right after that. We can do this through the dd command:

```bash
dd if=boot.bin of=disk.img conv=notrunc
dd if=stage2.bin of=disk.img bs=512 seek=1 conv=notrunc
```

Now, if we boot our "drive" with:

```bash
qemu-system-x86_64 -drive format=raw,file=disk.img
```

We should see:

```
BS2
```

---

The first stage prints `B`, then the second stage prints `S2` on the same line. If you see `BE`, the read failed. Check that `disk.img` contains both stages and that you're booting it as the first hard disk. To prove that control really passed to the second stage, change its `2` to a `3`, reassemble `stage2.asm`, repeat the `dd` command with `seek=1` and boot again. You should see `BS3`!

## Important Resources:

[NASM’s flat binary format](https://www.nasm.us/doc/nasm09.html)
[Ralf Brown's Interrupt List](https://www.ctyme.com/intr/int.htm)
[Wikipedia](https://en.wikipedia.org/wiki/BIOS_interrupt_call#Interrupt_table)

Most importantly, above all, don't be afraid to google and ask questions! In comparison to many programming spaces and help forums on the internet, osdev communities are very friendly and helpful, and as long as you have a genuine desire to learn (and don't use ai), you will be met with the smartest, most friendly people on the internet.
