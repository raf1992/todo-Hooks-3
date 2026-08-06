import { useMemo, useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completed = useMemo(() => {
    return todos.filter((todo) => todo.completed).length;
  }, [todos]);

  return (
    <div>
      <h2>✅ Smart Todo List</h2>

      <TodoForm addTodo={addTodo} />

      <div
        style={{
          display: "flex",
          gap: "15px",
          margin: "20px 0",
        }}
      >
        <div className="stat-card">
          <h3>Total</h3>
          <p>{todos.length}</p>
        </div>

        <div className="stat-card">
          <h3>Selesai</h3>
          <p>{completed}</p>
        </div>

        <div className="stat-card">
          <h3>Belum</h3>
          <p>{todos.length - completed}</p>
        </div>
      </div>

      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;