---
title: "PyCuriosity"
description: "An API explorer that fetches images from the Curiosity Rover."
type: workshop
authors:
  - { name: "agentblack-6000", github: "agentblack-6000" }
source: "https://workshops.hackclub.com/pycuriosity/"
license: "CC BY-SA 4.0"
topics: ["Web"]
category: "APIs and backends"
languages: ["Python", "Bash"]
difficulty: beginner
time: "40 minutes"
thumbnail: "https://cdn.hackclub.com/01a29051-0646-7cc6-90cd-029d8894ddba/0mars.jpg"
imported: true
last_checked: "2026-12-27"
changed: rewritten
---

Build an API explorer that gets images from Curiosity, a NASA Mars rover, such as this one!
![One of Curiosity's images](https://cdn.hackclub.com/01a29051-0646-7cc6-90cd-029d8894ddba/0mars.jpg)

This workshop should take about ~40 min.

## Project Overview
PyCuriosity is an API explorer that gets Curiosity’s images and image URLs. [An API](https://www.ibm.com/think/topics/api) is a way for programs to talk to each other. We’ll ask the [community-run Mars Rover Photos API](https://rovers.nebulum.one/) to find Curiosity’s pictures for a particular Earth date. It gives us a list of links. We’ll then ask NASA for the first image on that list.

Try [a sample query for June 3, 2024](https://rovers.nebulum.one/api/v1/rovers/curiosity/photos?earth_date=2024-06-03). You should see a list called `photos`. Each item describes a photo, including its camera and an `img_src` link. Open one of those links in another tab. Pretty cool, right? This service needs no account or API key. Don’t send it a NASA key.

## The Plan
Be sure to read the previous section if you're still confused as to what PyCuriosity is.

All great projects, big or small, always start with a plan. Planning out the project ahead of time saves confusion and 
provides a clear picture of the project, the resources to use, the skills to acquire. 

![Battle Plan GIF from Home Alone](https://cdn.hackclub.com/01a29051-076f-7445-b60e-f3f7c675c058/0giphy.gif)

Our command will look like this.

```sh
python project.py -m photos.txt 2024-06-03
```

1. Have Python read the two arguments after `-m`, the output file and the Earth date.
2. Validate both inputs before sending a request.
3. Ask the API for the photos. If the rover didn’t take any that day, tell the user.
4. Write the image URLs to `photos.txt` and save the first image next to it.

## Starting the project

[Set up Python](/docs/place-to-code/#python), make a file called `project.py` and [add the package](/docs/place-to-code/#add-a-package) we’ll use to talk to the API, `requests`.

```sh
python -m pip install requests
```

Start `project.py` with these imports. We’ll use Python’s built-in `argparse` to read the command line, `date` to check for real dates and `Path` to work with files.

```python
from argparse import ArgumentParser
from datetime import date
from pathlib import Path

import requests

ENDPOINT = "https://rovers.nebulum.one/api/v1/rovers/curiosity/photos"
```

## Programming `main()`

Add the following function below your imports. It calls a second function that we’ll write next.

```python
def main():
    parser = ArgumentParser(description="Find images taken by Curiosity")
    parser.add_argument("-m", "--mars", nargs=2, required=True,
                        metavar=("file_name", "date"))
    args = parser.parse_args()
    output, day = args.mars

    try:
        explore_mars_rover_photos(Path(output), day)
    except (ValueError, OSError) as error:
        parser.error(str(error))
```

Here `-m` and `--mars` are two names for the same option. [`nargs=2`](https://docs.python.org/3/library/argparse.html#nargs) tells Python to expect exactly two values, so you get a helpful message if you forget one. `metavar` gives those values names in the help text. Try `python project.py --help` once you’ve added the call to `main()` at the end.

## Programming `explore_mars_rover_photos`

Start our second function below `main`. A file ending in `.txt` gives us a place to store the URLs. [`date.fromisoformat`](https://docs.python.org/3/library/datetime.html#datetime.date.fromisoformat) checks for impossible dates like February 30. We compare the result with its standard `YYYY-MM-DD` spelling so that’s the only format we send.

```python
def explore_mars_rover_photos(output, day):
    if output.suffix.lower() != ".txt":
        raise ValueError("Choose a .txt file")
    if date.fromisoformat(day).isoformat() != day:
        raise ValueError("Use YYYY-MM-DD")
```

We’re finally ready to make a GET request! Continue **inside** that function. `params` holds the query parameters that [Requests](https://requests.readthedocs.io/en/latest/user/quickstart/#passing-parameters-in-urls) appends to the URL. For our test date, the URL ends in `?earth_date=2024-06-03`.

```python
    response = requests.get(ENDPOINT, params={"earth_date": day}, timeout=20)
    response.raise_for_status()
    photos = response.json()["photos"]
    if not photos:
        print("No photos for that day. Try 2024-06-03.")
        return
```

`timeout=20` limits how long we wait for a connection or for more data. `raise_for_status()` checks for an HTTP error before we read the body. `response.json()` turns the JSON into Python data. Check for an empty list before asking for the first element, or you might get an `IndexError`.

### Saving what we found

Continue at the same indentation. A list comprehension pulls the `img_src` string from each photo. The first request returned a list, but the next one returns the actual bytes of an image.

```python
    urls = [photo["img_src"] for photo in photos]
    image = requests.get(urls[0], timeout=20)
    image.raise_for_status()
    if not image.headers.get("Content-Type", "").startswith("image/jpeg"):
        raise ValueError("Expected a JPEG photo")
    output.write_text("\n".join(urls) + "\n", encoding="utf-8")
    output.with_suffix(".jpg").write_bytes(image.content)
    print(f"Saved {len(urls)} links and one photo.")
```

`write_text` stores one URL per line. `write_bytes` saves the photo without trying to turn it into text. `with_suffix` changes `photos.txt` to `photos.jpg`. Choose a fresh filename because running the same command again replaces these files.

Finally, **outside** both functions, call `main()` when the file is run as a script.

```python
if __name__ == "__main__":
    main()
```

## The finished program

```python title="project.py"
from argparse import ArgumentParser
from datetime import date
from pathlib import Path

import requests

ENDPOINT = "https://rovers.nebulum.one/api/v1/rovers/curiosity/photos"

def main():
    parser = ArgumentParser(description="Find images taken by Curiosity")
    parser.add_argument("-m", "--mars", nargs=2, required=True,
                        metavar=("file_name", "date"))
    args = parser.parse_args()
    output, day = args.mars

    try:
        explore_mars_rover_photos(Path(output), day)
    except (ValueError, OSError) as error:
        parser.error(str(error))

def explore_mars_rover_photos(output, day):
    if output.suffix.lower() != ".txt":
        raise ValueError("Choose a .txt file")
    if date.fromisoformat(day).isoformat() != day:
        raise ValueError("Use YYYY-MM-DD")

    response = requests.get(ENDPOINT, params={"earth_date": day}, timeout=20)
    response.raise_for_status()
    photos = response.json()["photos"]
    if not photos:
        print("No photos for that day. Try 2024-06-03.")
        return

    urls = [photo["img_src"] for photo in photos]
    image = requests.get(urls[0], timeout=20)
    image.raise_for_status()
    if not image.headers.get("Content-Type", "").startswith("image/jpeg"):
        raise ValueError("Expected a JPEG photo")
    output.write_text("\n".join(urls) + "\n", encoding="utf-8")
    output.with_suffix(".jpg").write_bytes(image.content)
    print(f"Saved {len(urls)} links and one photo.")

if __name__ == "__main__":
    main()
```

## Finishing up

```sh
python project.py --help
python project.py -m photos.txt 2024-06-03
```

Open `photos.txt` and `photos.jpg`. Compare the image with the first link in your file. Next try `2024-02-30` and check that Python rejects the invalid date.

If the community service is unavailable, try the sample query in your browser first. You can still test the file-writing code by temporarily replacing the three lines from `response =` through `photos =` with the line below. It points to one [Curiosity photograph](https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/04204/opgs/edr/ccam/CR0_770695044EDR_F1072484CCAM06202M_.JPG) from that day.

```python
    photos = [{"img_src": "https://mars.nasa.gov/msl-raw-images/proj/msl/redops/ods/surface/sol/04204/opgs/edr/ccam/CR0_770695044EDR_F1072484CCAM06202M_.JPG"}]
```

## Hacking
Here are some ways to expand on the project:
1. Add another API, such as the Astronomy Picture of the Day API. You could explore more of [NASA's APIs](https://api.nasa.gov), and use the data to plot graphs, store images, etc.
2. Integrate the project into a [Django app](https://docs.djangoproject.com/en/stable/intro/tutorial01/) to show all the photos.
3. Create a GUI with Python's builtin [`tkinter`](https://docs.python.org/3/library/tkinter.html) module, because GUIs look nicer and cleaner compared to a command line application, and are more user friendly if you want to share your project with the world.
