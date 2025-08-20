import React, { useState } from "react";

function Counter() {
  
  const [count, setCount] = useState(0);

  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>Simple Counter</h1>
      <h2>{count}</h2>
      <div style={styles.buttons}>
        <button onClick={decrement} style={styles.btn}>➖ Decrement</button>
        <button onClick={reset} style={styles.btn}>🔄 Reset</button>
        <button onClick={increment} style={styles.btn}>➕ Increment</button>
      </div>
    </div>
  );
}

// Inline styles for quick design
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginTop: "20px",
  },
  btn: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    borderRadius: "8px",
    border: "1px solid #333",
    backgroundColor: "#f0f0f0",
  }
};

export default Counter;
