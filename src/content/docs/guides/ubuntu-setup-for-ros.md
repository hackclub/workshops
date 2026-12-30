---
title: "Set up Ubuntu for ROS 2"
description: "Install Ubuntu 24.04 tools and ROS 2 Jazzy on a development computer."
type: guide
authors:
  - { name: "Logan Peterson" }
credits:
  - { name: "Waypoint", for: "the original ROS 2 setup reference", url: "https://github.com/hackclub/waypoint" }
source: "https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/reference/set-up-ubuntu-for-ros.md"
license: MIT
ysws: waypoint
topics: ["Hardware", "Terminal"]
category: "Robotics"
order: 1
languages: [Bash]
difficulty: intermediate
time: "30 minutes plus the download"
imported: true
finish: false
---

Use this guide to prepare an Ubuntu 24.04 computer for ROS 2 Jazzy. For official instructions and changes to package commands, consult the ROS 2 [Ubuntu deb installation guide](https://docs.ros.org/en/jazzy/Installation/Ubuntu-Install-Debs.html).

## Choose an Ubuntu terminal

**Windows:** Open PowerShell as an administrator and run:

~~~powershell
wsl --install -d Ubuntu-24.04
~~~

Restart if Windows asks, then open **Ubuntu 24.04** from the Start menu and create your Linux username and password. Run the Linux and ROS commands below in the Ubuntu terminal, not PowerShell.

**Ubuntu Linux:** Open your normal terminal and continue below.

**macOS:** Use an Ubuntu 24.04 virtual machine or a remote Ubuntu 24.04 computer. ROS 2 Jazzy's packages in this guide target Ubuntu.

## Add the ROS 2 package source

Run this setup on each Ubuntu computer that will use ROS 2:

~~~bash
sudo apt update
sudo apt install -y locales software-properties-common curl
sudo locale-gen en_US en_US.UTF-8
sudo update-locale LC_ALL=en_US.UTF-8 LANG=en_US.UTF-8
export LANG=en_US.UTF-8

sudo add-apt-repository universe -y
sudo apt update
export ROS_APT_SOURCE_VERSION=$(curl -s https://api.github.com/repos/ros-infrastructure/ros-apt-source/releases/latest | grep -F "tag_name" | awk -F'"' '{print $4}')
curl -L -o /tmp/ros2-apt-source.deb "https://github.com/ros-infrastructure/ros-apt-source/releases/download/$ROS_APT_SOURCE_VERSION/ros2-apt-source_$ROS_APT_SOURCE_VERSION.$(. /etc/os-release && echo $VERSION_CODENAME)_all.deb"
sudo dpkg -i /tmp/ros2-apt-source.deb
~~~

## Install ROS 2

On a development computer, install the desktop tools and RViz:

~~~bash
sudo apt update
sudo apt install -y ros-jazzy-desktop ros-dev-tools
sudo rosdep init
rosdep update
~~~

ros-jazzy-desktop includes RViz and the desktop tools. If rosdep init says it has already been initialized, skip that command and run rosdep update.

On a headless or resource-constrained robot computer, install the smaller ROS package set:

~~~bash
sudo apt update
sudo apt install -y ros-jazzy-ros-base ros-dev-tools
sudo rosdep init
rosdep update
~~~

ros-jazzy-ros-base does not install RViz, which is useful when the robot computer has limited memory or storage.

## Verify the installation

If you chose the smaller robot package set, install the two demos for this check with `sudo apt install ros-jazzy-demo-nodes-cpp ros-jazzy-demo-nodes-py`. The desktop package already includes them.

Every new terminal needs the ROS environment loaded. In the first terminal, run:

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 run demo_nodes_cpp talker
~~~

Leave the talker running. Open a second Ubuntu terminal, source ROS there too, and start the listener:

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 run demo_nodes_py listener
~~~

The listener should report messages from the talker. Stop both with Ctrl+C.

:::caution[Use Ubuntu's system Python]
Use Ubuntu's system Python for ROS packages installed with apt. Conda or an unrelated virtual environment can use a different Python interpreter, which can make ROS imports fail.
:::

Next, explore [ROS 2 fundamentals](/guides/ros2-fundamentals/) or create a [ROS 2 Python workspace](/guides/ros2-workspace-setup/).

## Source and license

Adapted from [Waypoint's Ubuntu setup reference](https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/reference/set-up-ubuntu-for-ros.md). No diagrams from the source were copied.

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
