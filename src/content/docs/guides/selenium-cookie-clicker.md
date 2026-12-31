---
title: "Automate Cookie Clicker with Python and Selenium"
description: "Write a script that drives a real browser to click cookies and buy buildings."
type: guide
authors:
  - { name: "Aditya" }
source: "https://github.com/hackclub/hackmas-day-8/blob/main/README.md"
topics: [Bots, Tools]
languages: ["Python"]
ysws: hackmas
difficulty: beginner
time: "45 minutes"
finish: false
imported: true
changed: rewritten
---

Hello! I’m Aditya. We’ll use [Selenium](https://www.selenium.dev/) to open Chrome, click the big cookie, and spend those cookies on buildings. Watch for a little cursor that starts earning cookies on its own.

## Setup

Install Chrome and [Python 3](/docs/place-to-code/#python). Open a terminal in a new project folder and create a virtual environment so Selenium stays separate from your other projects.

On macOS or Linux:

```sh
python3 -m venv .venv
source .venv/bin/activate
```

On Windows, in Command Prompt:

```bat
py -m venv .venv
.venv\Scripts\activate.bat
```

Run `python -m pip install selenium`, then create `main.py` in the folder.

## Writing the Code

Open up `main.py` and let's start by importing the necessary libraries:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
```

Now let’s open the page. Pick a language in Chrome, then come back to the terminal and press Enter. Selenium [waits](https://www.selenium.dev/documentation/webdriver/waits/) up to 30 seconds for the element whose HTML ID is `bigCookie` to become visible and enabled. As soon as it’s ready, `until` gives us the element to click.

```python
driver = webdriver.Chrome()
driver.get("https://ozh.github.io/cookieclicker/")
input("Choose a language, close any pop-ups, then press Enter here. ")
cookie = WebDriverWait(driver, 30).until(
    EC.element_to_be_clickable((By.ID, "bigCookie"))
)
```

The fun part is actually clicking it:

```python
for _ in range(50):
    cookie.click()
    time.sleep(0.05)
```

Each click earns cookies. The short pause lets you watch the counter go up. Now let’s spend them! Inspect a building in Chrome and you’ll see the game uses the class `product` for buildings and adds `enabled` to the ones we can afford.

```python
def buy_building(driver):
    buildings = driver.find_elements(By.CSS_SELECTOR, ".product.enabled")
    if buildings:
        buildings[-1].click()
```

The CSS selector matches elements with both classes. If the list is empty, the function does nothing. Otherwise, `[-1]` picks the last affordable building in the store. We check again next time because buying it changes what we can afford.

Replace the contents of `main.py` with the pieces put together below. The `while` loop repeats the 50 clicks and one shopping trip until you press Ctrl+C in the terminal. The `finally` block closes Chrome even if a step fails.

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time

def buy_building(driver):
    buildings = driver.find_elements(By.CSS_SELECTOR, ".product.enabled")
    if buildings:
        buildings[-1].click()

driver = webdriver.Chrome()
try:
    driver.get("https://ozh.github.io/cookieclicker/")
    input("Choose a language, close any pop-ups, then press Enter here. ")
    cookie = WebDriverWait(driver, 30).until(
        EC.element_to_be_clickable((By.ID, "bigCookie"))
    )
    while True:
        for _ in range(50):
            cookie.click()
            time.sleep(0.05)
        buy_building(driver)
        time.sleep(1)
except KeyboardInterrupt:
    print("Bot stopped.")
finally:
    driver.quit()
```

Run `python main.py` from your project folder. One cursor only makes a cookie every ten seconds. Once you own ten or so, check that the cookie count changes even during the one-second pause.


## What You've Learned

You now know:
- How to use Selenium to automate a web browser
- How to find and interact with elements on a webpage
- How to loop and conditionally perform actions
- How to waste a lot of computational resources for a silly game (a valuable life skill)

## Next Steps

Want to make it even more automated? Try:
- Adding logic to detect and click golden cookies
- Tracking your cookie per second (CPS) and logging it
- Creating a GUI to start/stop the bot
- Realizing this is just the beginning and you're now a full-stack Cookie Clicker developer

Now go forth and let your bot achieve cookie dominance.
