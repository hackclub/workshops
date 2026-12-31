---
title: "Create a ROS 2 Python workspace"
description: "Create, build, and run a small ROS 2 Python package."
type: guide
authors:
  - { name: "Logan Peterson" }
credits:
  - { name: "Waypoint", for: "the original ROS 2 workspace guide", url: "https://github.com/hackclub/waypoint" }
source: "https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/guides/ros2-package-guide/workspace.md"
license: MIT
ysws: waypoint
topics: ["Hardware", "Terminal"]
category: "Robotics"
order: 3
languages: [Bash, Python]
difficulty: intermediate
time: "1 hour"
imported: true
finish: false
---

This guide creates a small Python ROS 2 package. Its base is a workspace, the package folder, package metadata, and the setup instructions ROS uses to find nodes and other files.

The commands use ROS 2 Jazzy on Ubuntu 24.04. If ROS 2 is not installed yet, follow [Set up Ubuntu for ROS 2](/guides/ubuntu-setup-for-ros/). If nodes and topics are new to you, start with [ROS 2 fundamentals](/guides/ros2-fundamentals/).

## Choose names

Choose a workspace folder and a lowercase package name. This guide uses cool_rover_ws and cool_rover as examples.

:::tip[Package names]
ROS package names should use lowercase letters, numbers, and underscores. Pick a name that describes the package instead of a generic name such as test.
:::

## Create the package

Run these commands in an Ubuntu terminal:

~~~bash
source /opt/ros/jazzy/setup.bash
mkdir -p ~/cool_rover_ws/src
cd ~/cool_rover_ws/src
ros2 pkg create --build-type ament_python --license MIT cool_rover --dependencies rclpy
~~~

ament_python creates a Python package. Add message packages such as geometry_msgs or sensor_msgs to the dependency list if your code imports them.

Open the workspace in VS Code. On Windows, use the Remote - WSL window so VS Code edits the Ubuntu files directly.

## Know the package files

The important paths in this example are:

~~~text
cool_rover_ws/
  src/
    cool_rover/              ROS package
      cool_rover/            Python module that holds the nodes
      package.xml          package metadata and ROS dependencies
      setup.py             installation rules and ros2 run commands
      setup.cfg            installed Python executable location
      resource/cool_rover    package-index marker
~~~

The outer cool_rover/ is the ROS package. The inner cool_rover/ is the Python module. That double name is normal for Python ROS packages.

Before sharing the package, replace the generated author, description, maintainer email, and license metadata. The maintainer tag in package.xml expects an email address; replace its generated placeholder with a real contact address you are comfortable publishing or a project email.

When you add launch files or package-share lookup, add these execution dependencies to package.xml:

~~~xml
<exec_depend>ament_index_python</exec_depend>
<exec_depend>launch</exec_depend>
<exec_depend>launch_ros</exec_depend>
~~~

## Add project folders

Create folders for the parts of a robot package you need:

~~~bash
cd ~/cool_rover_ws/src/cool_rover
mkdir -p config launch urdf meshes rviz
~~~

| Folder | Purpose |
| --- | --- |
| config/ | Parameters such as pin assignments, limits, and sensor settings. |
| launch/ | Launch files for starting related nodes. |
| urdf/ | Optional robot description files for RViz. |
| meshes/ | Optional 3D models used by a robot description. |
| rviz/ | Optional saved RViz layouts. |

Keep values that change between robot builds in configuration files instead of burying them in node callbacks. That makes it easier to adjust wiring, limits, and sensor settings without rewriting control logic.

## Export a first node

A Python file is not a ROS node until the package is built and its executable is run. From `~/cool_rover_ws/src/cool_rover`, create `cool_rover/hello_node.py`.

~~~python
import rclpy
from rclpy.node import Node


class HelloNode(Node):
    def __init__(self):
        super().__init__('hello_node')
        self.counter = 0
        self.timer = self.create_timer(1.0, self.say_hello)

    def say_hello(self):
        self.counter += 1
        self.get_logger().info(f'Hello from my ROS 2 package #{self.counter}')


def main(args=None):
    rclpy.init(args=args)
    node = HelloNode()
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.try_shutdown()


if __name__ == '__main__':
    main()
~~~

The timer calls say_hello() once a second. rclpy.spin(node) keeps the process alive so timers and callbacks can run.

Each Python node needs a main() function and a matching entry in setup.py. Add this to its entry_points:

~~~python
entry_points={
    'console_scripts': [
        'hello = cool_rover.hello_node:main',
    ],
},
~~~

The executable name (hello), package name (cool_rover), module (hello_node), and function (main) must match.

## Install launch and config files

The folders you created are source folders until setup.py installs them. Install non-Python files in the package share directory instead of using hardcoded paths into the workspace.

Add these imports near the top of `setup.py`:

~~~python
from glob import glob
import os
~~~

Replace just the `data_files` argument in the existing `setup(...)` call. Keep the generated metadata and the `entry_points` you just edited.

~~~python
    data_files=[
        ('share/ament_index/resource_index/packages', ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
        (os.path.join('share', package_name, 'launch'), glob('launch/*.launch.py')),
        (os.path.join('share', package_name, 'config'), glob('config/*.yaml')),
        (os.path.join('share', package_name, 'urdf'), glob('urdf/*')),
        (os.path.join('share', package_name, 'meshes'), glob('meshes/*')),
        (os.path.join('share', package_name, 'rviz'), glob('rviz/*')),
    ],
~~~

The package share directory contains installed non-Python files. Launch files can use get_package_share_directory('cool_rover') to find configuration files after the package is built.

## Build the package

Build from the workspace root whenever you change package metadata, add a launch or config file, or add an executable:

~~~bash
cd ~/cool_rover_ws
source /opt/ros/jazzy/setup.bash
colcon build --symlink-install
source install/setup.bash
~~~

The first source loads the ROS 2 underlay for the current terminal. The second loads your workspace overlay, which tells this terminal about the package you just built. Run both commands again in each fresh terminal.

colcon creates build/, install/, and log/. The install/ folder is the built workspace ROS uses. `--symlink-install` makes Python edits faster to iterate on while you write the package.

## Check that ROS can find it

Run the node in one terminal:

~~~bash
cd ~/cool_rover_ws
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 run cool_rover hello
~~~

Leave it running. In a second terminal, inspect the package and node:

~~~bash
cd ~/cool_rover_ws
source /opt/ros/jazzy/setup.bash
source install/setup.bash
ros2 pkg prefix cool_rover
ros2 pkg executables cool_rover
ros2 node list
ros2 node info /hello_node
~~~

Expected results:

- ros2 pkg prefix prints a path inside the workspace's install/ folder.
- ros2 pkg executables lists cool_rover hello.
- /hello_node appears in ros2 node list while the first terminal is still running it.
- ros2 node info /hello_node prints information about the node.

If ros2 run cannot find the executable, check that the console_scripts entry has the exact package, module, and main names. If ROS cannot find the package, rebuild from the workspace root and source install/setup.bash again.

For more on package structure and launch files, see the official [ROS 2 Jazzy tutorials](https://docs.ros.org/en/jazzy/Tutorials.html).

## Source and license

Adapted from [Waypoint's ROS 2 workspace guide](https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/guides/ros2-package-guide/workspace.md). No diagrams from the source were copied.

~~~text
MIT License

Copyright (c) 2026 Logan Peterson

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
~~~
