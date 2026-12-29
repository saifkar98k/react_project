
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addtodo, removetodo } from "../feature/todo/todoSlice";

function Todo() {
 
  const todos = useSelector(state => state.todos.todos);

  
  const [input, setinput] = useState("");


  const dispatch = useDispatch();

  function handleAdd() {
    if (input.trim() === "") return;

    dispatch(addtodo(input));
    setinput("");
  }

  return (
    <div className="todo-container">

      <h1 className="todo-title">Todo App</h1>

      <div className="input-container">

        <input
          type="text"
          className="task-input"
          value={input}
          placeholder="Enter task"
          onChange={e => setinput(e.target.value)}
        />

        <button className="add-btn" onClick={handleAdd}>
          Add Task
        </button>

      </div>

      <div className="task-list">

        {todos.map(todo => (
          <div className="task-item" key={todo.id}>

            <span>{todo.text}</span>

            <button
              className="delete-btn"
              onClick={() => dispatch(removetodo(todo.id))}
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
