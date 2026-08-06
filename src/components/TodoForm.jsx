import { useRef, useState, useEffect } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    addTodo(text);

    setText("");

    inputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
  ref={inputRef}
  value={text}
  onChange={(e) => setText(e.target.value)}
  placeholder="Tambahkan tugas..."
/>

<button type="submit">
  ➕ Tambah
</button>
    </form>
  );
}

export default TodoForm;