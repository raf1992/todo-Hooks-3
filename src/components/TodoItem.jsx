function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#f8fafc",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "10px",
      }}
    >
      <span
        onClick={() => toggleTodo(todo.id)}
        style={{
          cursor: "pointer",
          fontWeight: "600",
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "gray" : "#222",
        }}
      >
        {todo.completed ? "✅" : "⭕"} {todo.text}
      </span>

      <button
        onClick={() => deleteTodo(todo.id)}
        style={{
          background: "#ef4444",
        }}
      >
        🗑 Hapus
      </button>
    </li>
  );
}

export default TodoItem;