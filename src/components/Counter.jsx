import { useState } from "react";

function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>🔢 Counter Demo (useState)</h2>

      <p
        style={{
          fontSize: "40px",
          fontWeight: "bold",
          margin: "20px 0",
          color: "#4f46e5",
        }}
      >
        {count}
      </p>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => setCount(count - 1)}>
          ➖ Kurangi
        </button>

        <button onClick={() => setCount(0)}>
          🔄 Reset
        </button>

        <button onClick={() => setCount(count + 1)}>
          ➕ Tambah
        </button>
      </div>
    </div>
  );
}

export default CounterDemo;