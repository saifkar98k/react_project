import { useContext, useState } from "react";
import { TodoContext } from "../context/Todo";
import "./Todo.css";


function Todo() {
  const { list, addTask, toggleTask, deleteTask } =
    useContext(TodoContext);

  const [task, setTask] = useState("");

  function handleAdd() {
    if (!task.trim()) return;

    addTask(task.trim());
    setTask("");
  }

  return (
    <div className="todo-container">

      <h1 className="todo-title">Todo App</h1>

      <div className="input-container">
        <input
          type="text"
          className="task-input"
          value={task}
          placeholder="Enter task"
          onChange={e => setTask(e.target.value)}
        />

        <button className="add-btn" onClick={handleAdd}>
          Add Task
        </button>
      </div>

      <div className="task-list">
        {list.map(task => (
          <div className="task-item" key={task.id}>

            <input
              type="checkbox"
              className="task-checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            <span className={task.completed ? "completed" : ""}>
              {task.text}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Todo;