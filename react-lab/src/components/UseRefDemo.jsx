import React, { useState, useRef } from "react";

function UseRefDemo() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);

  // Har render pe yeh badhega (but re-render cause nahi karega)
  renderCount.current += 1;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>useRef Demo (Avoid Re-render)</h1>

      <h2>Counter: {count}</h2>
      <h3>Component Rendered: {renderCount.current} times</h3>

      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default UseRefDemo;
