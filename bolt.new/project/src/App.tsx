import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <div className="counter-display">
        {count}
      </div>
      <div className="button-container">
        <button
          className="decrement-btn"
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
        <button
          className="increment-btn"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default App
