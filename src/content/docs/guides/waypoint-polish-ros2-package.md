---
title: "Polish your ROS 2 package"
description: "Tidy package metadata, prove your assets install, add an RViz model and write a README that explains the robot."
type: guide
authors:
  - { name: "Hack Club" }
source: "https://github.com/hackclub/waypoint/blob/547c4b14fe41ae982a4442ac985433237b54e39c/website/src/content/docs/guides/ros2-package-guide/polish.md"
ysws: waypoint
topics: ["Hardware"]
category: "Robotics"
order: 12
languages: ["Python"]
difficulty: intermediate
time: "1 hour"
finish: false
imported: true
changed: improved
---

Start with the [ROS 2 workspace](/guides/ros2-workspace-setup/) and your Python package. The examples use ROS 2 Jazzy on Ubuntu and the package name `cool_rover`. Your package is ready when it builds, ROS can discover its executables and assets from `install/`, the safety behavior is documented, and the remaining hardware choices are visible.

## Make the Repository Readable

A reader should be able to open the repository and quickly find:

- your ROS package source
- `config/` values for motor channels, limits, IMU settings, and dead-reckoning scales
- `launch/` files for normal bringup and your autonomous routine
- a README explaining what the robot does, its package layout, and how the nodes connect
- the chassis CAD and PCB files

A small topic diagram in the README is useful. Show teleop and autonomy feeding `/cmd_vel`, then the motor driver and odometry subscribing to it, with the IMU publishing separately.

## Confirm Package Metadata

Update `package.xml` and `setup.py` so they describe your project instead of the generated starter package.

Check these fields:

| File | Field | What it should say |
| --- | --- | --- |
| `package.xml` | `name` | your lowercase ROS package name |
| `package.xml` | `description` | what your robot package does |
| `package.xml` | `maintainer` | your name and a valid email attribute |
| `package.xml` | `license` | the license you chose, such as `MIT` |
| `package.xml` | dependencies | ROS packages your imports and launch files actually use |
| `setup.py` | `console_scripts` | one entry for each command you expect `ros2 run` to find |
| `setup.py` | `data_files` | installed launch, config, URDF, mesh, and RViz files |

Common dependencies for this guide include `rclpy`, `geometry_msgs`, `sensor_msgs`, `nav_msgs`, `std_msgs`, `tf2_ros`, `ament_index_python`, `launch`, and `launch_ros`. Add optional dependencies such as `xacro` or `robot_state_publisher` only if your package actually uses them.

Hardware libraries such as `python3-gpiozero`, `python3-lgpio`, `python3-smbus`, `python3-smbus2`, and `i2c-tools` are installed on the Raspberry Pi during bringup. Do not invent rosdep names for them if you have not verified them.

## Prove Asset Installation

ROS launch files should find configuration by package name, not by hardcoded paths into your source folder. That only works if `setup.py` installs the asset folders into the package share directory.

Merge these imports and `data_files` entries into your existing `setup.py`. Keep the other fields, including `version` and `entry_points`. Include only the folders your package actually has.

```python title="setup.py excerpt"
from glob import glob
import os

from setuptools import find_packages, setup

package_name = 'cool_rover'

setup(
    name=package_name,
    packages=find_packages(exclude=['test']),
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        (os.path.join('share', package_name, 'launch'), glob('launch/*.launch.py')),
        (os.path.join('share', package_name, 'config'), glob('config/*.yaml')),
        (os.path.join('share', package_name, 'urdf'), glob('urdf/*')),
        (os.path.join('share', package_name, 'meshes'), glob('meshes/*')),
        (os.path.join('share', package_name, 'rviz'), glob('rviz/*')),
    ],
)
```

After rebuilding, prove ROS can find the package and launch file from the installed workspace:

```bash title="Ubuntu terminal"
WORKSPACE_NAME="cool_rover_ws"
PACKAGE_NAME="cool_rover"

cd ~/"$WORKSPACE_NAME"
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
source install/setup.bash
ros2 pkg prefix "$PACKAGE_NAME"
ros2 pkg executables "$PACKAGE_NAME"
ros2 launch "$PACKAGE_NAME" bringup.launch.py --show-args
```

Expected result: every required executable appears, and `ros2 launch` finds the launch file without a source-path argument.

## Improve the Driving Experience

Use descriptive parameter names, keep an obvious maximum output limit, and document your dead-reckoning assumptions. If you want press/release GUI driving after standard teleop works, use the optional [event-based keyboard teleop extra](/guides/waypoint-event-based-keyboard-teleop/).

## Add a Robot Model in RViz

An STL of your own chassis can make RViz easier to understand. This is optional polish; the robot does not need an animated wheel model or a joint-state publisher for parts you are not controlling.

Keep the editable assembly in your repository's CAD folder as a `.step` or native CAD file. RViz does not render STEP directly from a URDF, so export a separate STL for viewing and place it under `meshes/` in the ROS package.

Before exporting, check:

- the model is the assembled chassis, not a random test body
- its forward direction matches your chosen `base_link` x axis
- its unit scale is known; many CAD tools export STL in millimeters while ROS uses meters
- the mesh is small enough to load quickly

### Describe the chassis

Create `urdf/robot.urdf` in the package folder next to `setup.py`. This complete model has one fixed body with no moving joints. Replace `cool_rover` and `chassis.stl` with your package and file names. The scale below converts millimeters to meters. For a mesh already in meters, use `1 1 1`.

```xml title="urdf/robot.urdf"
<robot name="cool_rover">
  <link name="base_link">
    <visual>
      <geometry>
        <mesh filename="package://cool_rover/meshes/chassis.stl" scale="0.001 0.001 0.001" />
      </geometry>
    </visual>
  </link>
</robot>
```

### Publish the model

Add `<exec_depend>robot_state_publisher</exec_depend>` and `<exec_depend>rviz2</exec_depend>` inside `<package>` in `package.xml` if they’re missing. Ensure `setup.py` includes the `urdf` and `meshes` entries above. Rebuild after adding the files.

```bash
source /opt/ros/jazzy/setup.bash
cd ~/cool_rover_ws
sudo apt install ros-jazzy-robot-state-publisher ros-jazzy-rviz2
colcon build --symlink-install --packages-select cool_rover
source install/setup.bash
share="$(ros2 pkg prefix --share cool_rover)"
ls "$share/urdf/robot.urdf" "$share/meshes/chassis.stl"
ros2 run robot_state_publisher robot_state_publisher --ros-args \
  -p robot_description:="$(cat "$share/urdf/robot.urdf")"
```

Leave the publisher running. The [robot state publisher](https://github.com/ros/robot_state_publisher/tree/jazzy) takes the URDF text as its `robot_description` parameter and publishes it on `/robot_description`. You can preview this single link without starting any motors or a joint-state publisher.

### Check it in RViz

In a second terminal, source the same workspace so RViz can resolve `package://cool_rover`.

```bash
source /opt/ros/jazzy/setup.bash
source ~/cool_rover_ws/install/setup.bash
rviz2
```

1. Under **Global Options**, set **Fixed Frame** to `base_link`. Click **Add → RobotModel**.
2. Set **Description Source** to **Topic** and **Description Topic** to `/robot_description`. If the model waits for data, use **Transient Local** durability for that topic so RViz gets the last published description.
3. Add **Axes** for `base_link`. Check that the front of your chassis points along positive X and compare its size with the grid. If the mesh is missing, check the file names printed by `ls` against the URI. After editing the URDF, restart the publisher to load it again.

During robot bringup, switch the fixed frame to `odom` once your odometry node publishes `odom → base_link`. The model should now follow that transform.

## Write Down the Decisions

Add a short design note to your README covering:

- your motor driver and how the left/right motor requests are mixed
- which GPIO or driver channels came from your PCB
- why your output limit and watchdog values make sense
- the IMU's orientation in the chassis and the `base_link -> imu_link` relationship
- how open-loop dead reckoning works on the encoder-free kit
- what your autonomous routine does and why you chose it
- which checks passed during physical bringup

Those notes make robot debugging much smoother.

## README Starter Shape

```text title="README.md outline"
# Cool Rover ROS 2 Package

## What the robot does
Short project description and a photo or render.

## Package layout
- `cool_rover/`: Python nodes
- `config/robot.yaml`: pins, limits, sensor settings
- `launch/bringup.launch.py`: required robot nodes
- `launch/auton.launch.py`: autonomous run

## ROS graph
Teleop/autonomy -> `/cmd_vel` -> motor driver and open-loop odometry.
IMU node -> `/imu/data_raw`.
Odometry -> `/odom`, `/path`, and `odom -> base_link`.

## Design decisions
Motor mapping, inversion, watchdog, IMU mounting, odometry limits, autonomy route.

## Bringup evidence
Package discovery commands, watchdog check, motor direction check, IMU check, RViz fixed frame.

## Known limitations
No wheel encoders, command-based odometry drift, no SLAM or map frame.
```
