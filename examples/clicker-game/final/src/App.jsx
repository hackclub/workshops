import React, { useEffect, useState } from 'react'
import './App.css'

function App() {
  // count is the score; setCount updates it and re-renders the page
  const [count, setCount] = useState(0)

  // Register one keyboard listener that resets the score, and remove it on unmount
  useEffect(() => {
    const resetCount = () => setCount(0)
    window.addEventListener('keydown', resetCount)
    return () => window.removeEventListener('keydown', resetCount)
  }, [])

  return (
    <div
      onClick={() => {
        setCount(count + 1)
      }}
      className="App"
    >
      <h1>{count}</h1>
      <h4>Click anywhere to add to your count! Press any key to reset.</h4>
    </div>
  )
}

export default App
