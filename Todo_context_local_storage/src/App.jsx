import { useState, useEffect } from "react";
import "./App.css";
import Todo from "./component/Todo";
import  TodoProvider from "./context/TodoProvider";

function App() {

  
  

 

  return (
    <TodoProvider>
      <Todo />
    </TodoProvider>
  );
}

export default App;