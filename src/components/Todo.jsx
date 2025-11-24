import "./Todo.css";

// text has being passed here as argument
const Todo = ({ text, faustin, todos, setTodos }) => {
  // Events

  const deleteHandler = () => {
    setTodos(todos.filter((element) => element.id !== faustin.id));
  };

  const completeHandler = () => {
    setTodos(
      todos.map((item) => {
        if (item.id === faustin.id) {
          return { ...item, completed: !item.completed };
        }
        return item;
      })
    );
  };

  return (
    <div className="todo">
      <li className={`todo-item ${faustin.completed ? "completed" : ""}`}>
        {text}
      </li>
      <button className="complete-btn">
        <img
          onClick={deleteHandler}
          className="style-todo"
          src={"/trash.svg"}
          alt=""
        />
      </button>
      <button className="complete-btn">
        <img
          onClick={completeHandler}
          className="style-todo"
          src={"/checkmark.svg"}
          alt=""
        />
      </button>
    </div>
  );
};
export default Todo;
