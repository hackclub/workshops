---
title: "ROS 2 fundamentals"
description: "Learn the ROS 2 environment, nodes, topics, message types, and Python nodes."
type: guide
authors:
  - { name: "Logan Peterson" }
credits:
  - { name: "Waypoint", for: "the original ROS 2 guide", url: "https://github.com/hackclub/waypoint" }
source: "https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/guides/ros2-package-guide/fundamentals.md"
license: MIT
ysws: waypoint
topics: ["Hardware", "Terminal"]
category: "Robotics"
order: 2
languages: [Bash, Python]
difficulty: intermediate
time: "1 hour"
imported: true
finish: false
---

This computer-only warmup introduces the ROS 2 terms and commands used in the next guide. You do not need to write a robot package yet.

The commands use ROS 2 Jazzy on Ubuntu 24.04. If ROS 2 is not installed yet, follow [Set up Ubuntu for ROS 2](/guides/ubuntu-setup-for-ros/).

## 1. Load the ROS 2 environment

Read the official [Configure the ROS 2 environment tutorial](https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Configuring-ROS2-Environment.html), especially the parts about sourcing setup.bash and environment variables.

Run these commands in an Ubuntu terminal:

~~~bash
source /opt/ros/jazzy/setup.bash
printenv ROS_DISTRO
which ros2
ros2 --help
~~~

Expected results:

- printenv ROS_DISTRO prints jazzy.
- which ros2 prints a path ending in ros2.
- `ros2 --help` lists command groups such as node, topic, interface, and run.

The source command changes the current shell. It does not install new files or affect terminals that are already open. /opt/ros/jazzy/setup.bash is the ROS 2 underlay: the installed ROS system that a workspace can build on top of.

## 2. Run two nodes

A **node** is a participant in the ROS graph. A running program can contain one or more nodes.

Read the official [Understanding ROS 2 nodes tutorial](https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Nodes/Understanding-ROS2-Nodes.html). Focus on ros2 run, ros2 node list, and ros2 node info.

In one terminal, start the talker and leave it running:

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 run demo_nodes_cpp talker
~~~

In a second terminal, start the listener:

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 run demo_nodes_py listener
~~~

In a third terminal, inspect the graph:

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 node list
ros2 node info /talker
ros2 node info /listener
~~~

You should see /talker and /listener while those processes are running. Stop them with Ctrl+C when you are done. Multiple terminals are normal in ROS 2: one can run a node while another inspects it.

## 3. Inspect a topic

Read the official [Understanding ROS 2 topics tutorial](https://docs.ros.org/en/jazzy/Tutorials/Beginner-CLI-Tools/Understanding-ROS2-Topics/Understanding-ROS2-Topics.html). Focus on listing, echoing, checking types, and checking rates. You can skip rqt_graph if it is not installed.

Start the talker again if you stopped it. In another terminal, run the commands one at a time. Press Ctrl+C to stop `echo` before starting `hz`, then Ctrl+C again to stop `hz`.

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 topic list -t
ros2 topic info /chatter --verbose
ros2 topic echo /chatter
ros2 topic hz /chatter
~~~

/chatter should appear with a message type. The verbose topic info shows publishers and subscribers, topic echo prints message contents, and topic hz estimates the publish rate.

A topic name and a message type both matter. Two nodes communicate when they use the same topic name and compatible message types.

## 4. Read a message type

Run:

~~~bash
source /opt/ros/jazzy/setup.bash
ros2 interface show geometry_msgs/msg/Twist
~~~

You should see linear and angular, each with a Vector3. ROS messages can contain other messages, so inspecting the type helps you understand the fields a node publishes or receives.

## 5. Read a Python node

Open the official [Python publisher and subscriber tutorial](https://docs.ros.org/en/jazzy/Tutorials/Beginner-Client-Libraries/Writing-A-Simple-Py-Publisher-And-Subscriber.html). Use it to find:

| Thing to find | Why it matters |
| --- | --- |
| class ... (Node) | ROS Python nodes are classes that inherit from Node. |
| Node name | It appears in ros2 node list and can be used in configuration. |
| Publisher | A publisher sends messages to a topic. |
| Subscription | A subscription receives messages from a topic. |
| Callback | A callback runs when a message arrives. |
| Timer | A timer runs a function at a chosen rate. |
| publish | This sends a message onto a topic. |
| rclpy.init | This starts ROS support in the process. |
| rclpy.spin | This keeps the node alive so callbacks and timers can run. |
| main | This is the function exposed as a package executable. |

You are ready to create a package when you can explain what is running, what is communicating, which message type is exchanged, why multiple terminals are useful, and how to stop a node.

Next, follow [Create a ROS 2 Python workspace](/guides/ros2-workspace-setup/).

## Source and license

Adapted from [Waypoint's ROS 2 fundamentals guide](https://github.com/hackclub/waypoint/blob/main/website/src/content/docs/guides/ros2-package-guide/fundamentals.md). No diagrams from the source were copied.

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
