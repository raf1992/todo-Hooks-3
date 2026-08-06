import { useCallback, useState } from "react";

function ItemList() {
  const [items, setItems] = useState([]);

  const addItem = useCallback(() => {
    setItems((prev) => [...prev, `Item ${prev.length + 1}`]);
  }, []);

  return (
    <div>
      <h2>5. useCallback</h2>

      <button onClick={addItem}>
        Tambah Item
      </button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ItemList;