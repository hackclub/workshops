---
title: "Event-Based Keyboard Teleop"
description: "Build a Tk keyboard controller that publishes ROS 2 Twist messages while keys are held and stops on release."
type: guide
authors:
  - name: "Hack Club"
source: "https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/extras/event-based-keyboard-teleop.md"
license: MIT
ysws: waypoint
topics: ["Hardware"]
category: "Robotics"
order: 9
languages: ["Python", "Bash"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: rewritten
---

Try [standard keyboard teleop](/guides/waypoint-add-teleop-and-autonomy/#use-standard-teleop-first) first if you already have a robot. Here we’ll write a small GUI that can tell when you let go of a key. You can build and test the whole thing without a robot.

Use a desktop with a [ROS 2 Jazzy Python workspace](/guides/ros2-workspace-setup/). The examples use `~/cool_rover_ws` and a package named `cool_rover`. Substitute your names throughout.

## Install Tk

Run this on the computer that will drive the robot:

```bash
sudo apt update
sudo apt install -y python3-tk
```

On WSL, this also needs a working GUI display such as WSLg.

## Keep track of the keys

Create `src/cool_rover/cool_rover/keyboard_teleop.py` inside your workspace. Start with a function that turns a set of held keys into a [Twist](/guides/waypoint-ros2-message-types/) message.

```python
import tkinter as tk

import rclpy
from geometry_msgs.msg import Twist


def command(keys):
    msg = Twist()
    msg.linear.x = 0.10 * (('w' in keys) - ('s' in keys))
    msg.angular.z = 0.30 * (('a' in keys) - ('d' in keys))
    return msg
```

Python treats `True` as 1 and `False` as 0 in subtraction. Hold W and A together and you get both forward motion and a left turn. Let go of W and only the turn remains. Opposite keys cancel, and an empty set gives a stop command. The numbers here are example speeds in meters and radians per second for testing.

## Listen for presses and releases

Add this below `command`. The publisher uses a separate preview topic so you can inspect the messages before connecting anything to motors.

```python
def main(args=None):
    rclpy.init(args=args)
    node = rclpy.create_node('keyboard_teleop')
    publisher = node.create_publisher(Twist, 'teleop_preview', 1)
    window = tk.Tk()
    window.title('Rover controls')
    tk.Label(window, text='W/S: drive   A/D: turn   Q: stop and quit',
             padx=20, pady=20).pack()
    held = set()

    def publish():
        if rclpy.ok():
            publisher.publish(command(held))

    def stop(event=None):
        held.clear()
        publish()

    def press(event):
        key = event.keysym.lower()
        if key == 'q':
            window.destroy()
        elif key in {'w', 'a', 's', 'd'} and key not in held:
            held.add(key)
            publish()

    def release(event):
        key = event.keysym.lower()
        if key in held:
            held.discard(key)
            publish()

    def tick():
        if not rclpy.ok():
            window.destroy()
            return
        rclpy.spin_once(node, timeout_sec=0.0)
        publish()
        window.after(100, tick)

    window.bind('<KeyPress>', press)
    window.bind('<KeyRelease>', release)
    window.bind('<FocusOut>', stop)
    window.after(100, tick)
    try:
        window.mainloop()
    finally:
        stop()
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
```

A set stores each key once, so repeated press events don’t build up speed. Each release updates the command immediately. Losing focus clears the whole set in case a release goes to another window.

`window.after` schedules another update in about 100 ms. That keeps fresh commands flowing even if the operating system never repeats a key. The zero timeout lets ROS process work without holding up Tk. The final stop is best effort. A dropped connection or a crashed process can prevent it from arriving, so a motor controller still needs its own watchdog.

## Add the Executable

Make sure `package.xml` lists `rclpy` and `geometry_msgs` as dependencies. Add this line to the existing `console_scripts` list in `setup.py`, keeping your other executables.

```python
'event_teleop = cool_rover.keyboard_teleop:main',
```

Build and source the workspace:

```bash
WORKSPACE_NAME="cool_rover_ws"
PACKAGE_NAME="cool_rover"

cd ~/"$WORKSPACE_NAME"
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
source install/setup.bash
ros2 pkg executables "$PACKAGE_NAME"
```

Expected result: the executable list includes `cool_rover event_teleop` if you used the example names.

## Test without motors

With the robot disconnected, run the controller in the terminal you just used.

```bash
ros2 run cool_rover event_teleop
```

Open a second terminal and watch the preview.

```bash
source /opt/ros/jazzy/setup.bash
ros2 topic echo /teleop_preview
```

Focus the Tk window. Hold W and A. Look for `linear.x` near `0.10` and `angular.z` near `0.30`. Release W and check that only `linear.x` drops to zero. Switch to another window while holding A. Both values should drop to zero and stay there. Return to the controls and press Q to quit. If your desktop generates alternating press and release events during key repeat, you may see extra zeros. Resolve that before driving.

## Connect a robot only after testing

Follow the [robot bringup checks](/guides/waypoint-ros2-robot-bringup/) first. Verify that the motor node stops on stale commands, choose speeds suitable for your machine and secure the robot on a stand with the wheels clear. Stop other teleop and autonomy publishers. Keep a physical way to cut motor power within reach.

When the motor node expects `Twist` on `/cmd_vel`, you can remap the preview topic for a supervised stand test.

```bash
ros2 run cool_rover event_teleop --ros-args -r teleop_preview:=/cmd_vel
```

Check `ros2 topic info /cmd_vel --verbose` for just one publisher. Verify that releasing the keys, changing focus and quitting all stop the wheels. Keep the watchdog enabled.
