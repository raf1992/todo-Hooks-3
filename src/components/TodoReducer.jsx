import { useReducer, useState } from "react";

const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload,
          completed: false,
        },
      ];

    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case "DELETE":
      return state.filter((todo) => todo.id !== action.payload);

    default:
      return state;
  }
}

function TodoReducer() {
  const [text, setText] = useState("");
  const [todos, dispatch] = useReducer(reducer, initialState);

  const addTodo = () => {
    if (text.trim() === "") return;

    dispatch({
      type: "ADD",
      payload: text,
    });

    setText("");
  };

  return (
    <div>
      <h2>6. useReducer</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Masukkan todo..."
      />

      <button onClick={addTodo}>Tambah</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              onClick={() =>
                dispatch({
                  type: "TOGGLE",
                  payload: todo.id,
                })
              }
              style={{
                cursor: "pointer",
                textDecoration: todo.completed
                  ? "line-through"
                  : "none",
              }}
            >
              {todo.text}
            </span>

            <button
              onClick={() =>
                dispatch({
                  type: "DELETE",
                  payload: todo.id,
                })
              }
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoReducer;