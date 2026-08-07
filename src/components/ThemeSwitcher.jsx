import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function ThemeSwitcher() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme === "dark" ? "#222" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
        padding: "20px",
      }}
    >
      
      <h2>7. useContext</h2>

      <h3>Theme : {theme}</h3>

      <button onClick={toggleTheme}>Ganti Tema</button>
    </div>
  );
}

export default ThemeSwitcher;