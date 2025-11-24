import { useEffect, useState } from "react";
import "./App.css";
import Form from "./components/Form";
import TodoList from "./components/TodoList";

function App() {
  // states
  const [inputText, setInputText] = useState("");

  const [todos, setTodos] = useState([]);

  const [status, setStatus] = useState("all");

  const [filteredTodos, setFilteredTodos] = useState([]);

  // run once when the app refresh

  // UseEffect helps run a function anytime a state changes
  useEffect(() => {
    getLocalTodos();
  }, []);

  // functions
  const saveLocalTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const getLocalTodos = () => {
    if (localStorage.getItem("todos") === null) {
      localStorage.setItem("todos", JSON.stringify([]));
    } else {
      let todoLocal = JSON.parse(localStorage.getItem("todos"));
      setTodos(todoLocal);
    }
  };

  useEffect(() => {
    // Filter logic
    switch (status) {
      case `completed`:
        setFilteredTodos(todos.filter((faustin) => faustin.completed === true));
        break;

      case `uncompleted`:
        setFilteredTodos(
          todos.filter((faustin) => faustin.completed === false)
        );
        break;

      default:
        setFilteredTodos(todos);
        break;
    }
    // Save to localStorage
    saveLocalTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todos, status]);
  return (
    <>
      <div className="app">
        <header>
          <h1>My Todo-List</h1>
        </header>
      </div>
      {/* states being mounted inside the Form rendered here as props */}
      <Form
        todos={todos}
        setTodos={setTodos}
        inputText={inputText}
        setInputText={setInputText}
        setStatus={setStatus}
        status={status}
      />
      <TodoList
        todos={todos}
        setTodos={setTodos}
        filteredTodos={filteredTodos}
      />
    </>
  );
}

export default App;
