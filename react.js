//Question

// Explain props, state, useState, and useEffect with an example each. Upload the code on GitHub and share the repo link.
// 1.	Props (Properties)
// Props are used to pass data from one component to another. They are read-only.
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}
function App() {
  return <Greeting name="Payal" />;
}

// 2. State
// State is used to store and manage data within a component.
import React, { Component } from "react";
class Counter extends Component {   constructor() {     super();     this.state = { count: 0 };   }
  render() {     return <h1>Count: {this.state.count}</h1>;   }
}
// 3.	useState Hook
// useState allows functional components to have state.
import React, { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
// 4.	useEffect Hook

// useEffect is used to perform side effects like fetching data or timers.
import React, { useState, useEffect } from "react";
function Timer() {
  const [time, setTime] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prevTime) => prevTime + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return <h1>Time: {time}</h1>;
}
