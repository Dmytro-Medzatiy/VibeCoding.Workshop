import { useState } from 'react';
import '../App.css'; // Importing App.css to keep counter styles if they were there

export default function Example1() {
  const [count, setCount] = useState(0);

  return (
    <div className="page-container">
      <h1>Example 1</h1>
      <p>This page contains the basic counter.</p>
      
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
    </div>
  );
}
