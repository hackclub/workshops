---
title: "React Native app guide"
description: "Build a React Native app that runs on your phone, from setup to your first screen."
topics: [Web]
difficulty: intermediate
time: "3 hours"
source: https://github.com/hackclub/pixl/blob/main/docs/280-react-native.md
license: MIT
ysws: pixl
credits:
  - { name: "Pixl", for: "original guide and MIT copyright holder (2026)", url: "https://github.com/hackclub/pixl" }
last_checked: "2026-12-19"
---

# React Native app guide

^ React Native plus Expo gets a real app onto your actual phone, hot-reloading as you type.

## 1. Create your Expo project

Run this in your terminal:

```bash
npx create-expo-app my-mobile-app --template blank
cd my-mobile-app
npx expo install @react-native-async-storage/async-storage
npx expo start
```

The blank template gives you a simple `App.js` entry point for this example. Scan the QR code in your terminal with the **Expo Go** app and the app opens on your phone, updating as you edit.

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
        onPress={() => setCount(count + 1)}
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

## 3. Local data persistence

`@react-native-async-storage/async-storage` keeps data around between app restarts. The package was installed in the setup step. Call these functions from your component or another async function:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

async function saveData() {
  await AsyncStorage.setItem('@saved_data', JSON.stringify({ level: 5 }));
}

async function loadData() {
  const jsonValue = await AsyncStorage.getItem('@saved_data');
  return jsonValue != null ? JSON.parse(jsonValue) : null;
}
```

## 4. Keep building

Try adding another screen or saving the counter value with AsyncStorage. See the [Expo documentation](https://docs.expo.dev/) when you are ready to explore more of the platform.

Adapted from the original guide by Pixl ([source](https://github.com/hackclub/pixl/blob/main/docs/280-react-native.md)), copyright (c) 2026 Pixl. The source [MIT License](/licenses/pixl-MIT.txt) is included here.
