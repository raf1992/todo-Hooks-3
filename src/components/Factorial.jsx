import { useMemo, useState } from "react";

function Factorial() {
  const [number, setNumber] = useState(1);

  const factorial = (n) => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
  };

  const result = useMemo(() => factorial(number), [number]);

  return (
    <div>
      <h2>4. useMemo</h2>

      <input
        type="number"
        value={number}
        onChange={(e) => setNumber(Number(e.target.value))}
      />

      <h3>Hasil: {result}</h3>
    </div>
  );
}

export default Factorial;