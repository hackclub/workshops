---
title: "React Native app guide"
description: "Build a React Native app that runs on your phone, from setup to your first screen."
topics: [Web]
difficulty: intermediate
time: "3 hours"
source: https://github.com/hackclub/pixl/blob/main/docs/280-react-native.md
license: "No license in the source repo"
---

# React Native app guide

^ React Native plus Expo gets a real app onto your actual phone, hot-reloading as you type.

## 1. Create your Expo project

Run this in your terminal:

```bash
npx create-expo-app my-mobile-app
cd my-mobile-app
npx expo start
```

Scan the QR code in your terminal with the **Expo Go** app and the app opens on your phone, updating as you edit.

## 2. Building a screen

A screen, using native layout components:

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

`@react-native-async-storage/async-storage` keeps data around between app restarts:

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Saving data
await AsyncStorage.setItem('@saved_data', JSON.stringify({ level: 5 }));

// Loading data
const jsonValue = await AsyncStorage.getItem('@saved_data');
const data = jsonValue != null ? JSON.parse(jsonValue) : null;
```

## 4. Submitting your build

For your Pixl ship, record a short video of the app running on your phone, or link an Expo snack or test build, alongside the repo.
