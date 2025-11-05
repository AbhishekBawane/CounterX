import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{marginTop: "10px", marginLeft:"50px" }}>
      <h1 style={{fontFamily: "Times New Roman", fontSize: "40px"}}>Counter App</h1>
      <p >Count: {count}</p>

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default App;
