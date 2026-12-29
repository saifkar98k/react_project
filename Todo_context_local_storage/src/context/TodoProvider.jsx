import { useState, useEffect } from "react";
import { TodoContext } from "./Todo";
import { useContext } from "react";
function TodoProvider({ children }) {

  const [list, setList] = useState(() => {
    const savedList = localStorage.getItem("todos");

    return savedList ? JSON.parse(savedList) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "todos",
      JSON.stringify(list)
    );
  }, [list]);

  function addTask(text) {
    const newTask = {
      id: crypto.randomUUID(),
      text: text,
      completed: false
    };

    setList(prev => [...prev, newTask]);
  }

  function toggleTask(id) {
    setList(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setList(prev =>
      prev.filter(task => task.id !== id)
    );
  }

  const value = {
    list,
    addTask,
    toggleTask,
    deleteTask
  };

  return (
    <TodoContext.Provider value={value}>
      {children}
    </TodoContext.Provider>
  );
}

export default TodoProvider;