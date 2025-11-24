import React from "react";
import "./Form.css";

const Form = ({ inputText, setInputText, todos, setTodos, setStatus }) => {
  const inputTextHandler = (e) => {
    // console.log(e.target.value);
    setInputText(e.target.value);
  };

  const submitTodoHandler = (e) => {
    e.preventDefault();
    // spreading the list of todos in this array
    setTodos([
      ...todos,
      { text: inputText, completed: false, id: Math.random() * 1000 },
    ]);
    setInputText("");
  };

  const statusHandler = (e) => {
    setStatus(e.target.value);
  };

  return (
    <form action="">
      <input
        value={inputText}
        onChange={inputTextHandler}
        placeholder="What is today's task?"
        type="text"
        className="todo-input"
      />
      <button onClick={submitTodoHandler} type="submit" className="todo-btn">
        Add task
      </button>
      <div className="select">
        <select onChange={statusHandler} name="todos" className="todo-list">
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="uncompleted">Uncompleted</option>
        </select>
        <img src={"/minus.svg"} alt="" className="add-todo" />
        <img src={"/plus.svg"} alt="" className="add-todo" />
      </div>
    </form>
  );
};

export default Form;
