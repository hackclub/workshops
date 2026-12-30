---
title: "React Native app guide"
description: "Build a React Native app that runs on your phone, from setup to your first screen."
topics: [Web]
languages: ["JavaScript"]
difficulty: intermediate
time: "1 hour"
source: https://github.com/hackclub/pixl/blob/main/docs/280-react-native.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
last_checked: "2026-12-19"
changed: rewritten
---

React Native plus Expo lets you try a screen on your phone as you build it. We'll make a tap counter, then teach it to remember your score.

## 1. Create your Expo project

Install [Node.js LTS](https://nodejs.org/) and check [Expo Go](https://expo.dev/go) for your phone and supported SDK. From a terminal, create a blank JavaScript project. This template has an `App.js` entry point so you can start with just one screen.

```bash
npx create-expo-app@latest my-mobile-app --template blank
cd my-mobile-app
npx expo install @react-native-async-storage/async-storage
npx expo start
```

`expo install` picks a storage library compatible with the project's SDK. `expo start` runs the development server. Leave the terminal open and connect the phone and computer to the same Wi-Fi. Scan the QR code with Expo Go on Android or the Camera app on iOS. On a physical iPhone, sign in to Expo Go and run `npx expo login` on the computer with the same account.

If the devices can't reach each other, stop the server with Ctrl+C and try `npx expo start --tunnel`. If Expo Go reports an incompatible SDK, check the `expo` version in `package.json` against the versions offered for your device. Use a matching Expo Go build where available or follow [Expo's environment guide](https://docs.expo.dev/get-started/set-up-your-environment/) for a development build. You can also test the counter in a browser by running `npx expo install react-dom react-native-web @expo/metro-runtime` and then `npx expo start --web`.

## 2. Building a screen

Replace the contents of `App.js` with this screen, using native layout components:

```javascript
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pixl Mobile</Text>
      <Text style={styles.counter}>Count: {count}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => setCount(previous => previous + 1)}
      >
        <Text style={styles.buttonText}>Tap Me</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121110',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#f5eedc', marginBottom: 12 },
  counter: { fontSize: 18, color: '#e5a93c', marginBottom: 20 },
  button: { backgroundColor: '#e5a93c', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  buttonText: { color: '#121110', fontWeight: 'bold' }
});
```

`View` holds the layout, `Text` shows the current number, and `TouchableOpacity` calls `onPress` each time you tap. `useState(0)` starts the count at zero. Passing a function to `setCount` lets each tap add one to the latest count.

Save and tap three times. You should see **Count: 3**. Reload the app from the developer menu. The number goes back to zero because it's only in memory.

## 3. Remember the count

We'll use [Expo's AsyncStorage package](https://docs.expo.dev/versions/latest/sdk/async-storage/) to keep the number on the device. This example uses the 2.x API. Replace the React import at the top of `App.js` with these imports.

```javascript
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
```

Inside `App`, replace the `const [count, setCount]` line with this block. Leave the rest of the screen as it was.

```javascript
const [count, setCount] = useState(null);

useEffect(() => {
  AsyncStorage.getItem('count')
    .then(value => setCount(Number(value ?? 0)))
    .catch(error => {
      console.warn(error);
      setCount(0);
    });
}, []);

useEffect(() => {
  if (count !== null) {
    AsyncStorage.setItem('count', String(count)).catch(console.warn);
  }
}, [count]);

if (count === null) return <Text>Loading…</Text>;
```

The first effect reads once when the screen opens. The second writes when the count changes. Storage holds strings, so we convert in both directions. Starting with `null` keeps us from saving a zero over the old count while the read is still running.

Save the file, reload once, tap a few times, wait a moment and reload again. Your count should come back. Try adding a reset button with `onPress={() => setCount(0)}` and check that zero sticks too.

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/280-react-native.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
