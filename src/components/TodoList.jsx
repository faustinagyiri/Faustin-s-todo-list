import "./TodoList.css";
// import components
import Todo from "./Todo";
// rendering the todo component component inside the TodoList

const TodoList = ({ todos, setTodos, filteredTodos }) => {
  console.log(todos);

  return (
    <div className="todo-container">
      <ul className="todo-list">
        {/* mapping the todos has being changed to filtered todos */}
        {filteredTodos.map((faustin) => (
          <Todo
            todos={todos}
            setTodos={setTodos}
            faustin={faustin}
            text={faustin.text}
            key={faustin.id}
          />
        ))}
      </ul>
    </div>
  );
};
export default TodoList;
