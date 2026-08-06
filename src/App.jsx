import "./index.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CounterDemo from "./components/Counter";
import Users from "./components/Users";
import InputFocus from "./components/InputFocus";
import Factorial from "./components/Factorial";
import ItemList from "./components/ItemList";
import TodoReducer from "./components/TodoReducer";
import ThemeProvider from "./components/ThemeContext";
import ThemeSwitcher from "./components/ThemeSwitcher";
import ScrollTracker from "./components/ScrollTracker";
import TodoApp from "./components/TodoApp";

function App() {
  return (
    <ThemeProvider>
      <div className="container">
        <Header />

        <div className="card">
          <CounterDemo />
        </div>

        <div className="card">
          <Users />
        </div>

        <div className="card">
          <InputFocus />
        </div>

        <div className="card">
          <Factorial />
        </div>

        <div className="card">
          <ItemList />
        </div>

        <div className="card">
          <TodoReducer />
        </div>

        <div className="card">
          <ThemeSwitcher />
        </div>

        <div className="card">
          <ScrollTracker />
        </div>

        <div className="card">
          <TodoApp />
        </div>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;