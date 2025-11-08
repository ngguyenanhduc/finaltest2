import React, { useState } from "react";
import "./App.css";
import Tabs from "./components/Tabs";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");

  const addTask = (task) => {
    const newTask = { id: Date.now(), text: task, active: true };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, active: !task.active } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const deleteAllCompleted = () => {
    setTasks(tasks.filter((task) => task.active === true));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return task.active === true;
    if (filter === "Completed") return task.active === false;
    return true;
  });

  return (
    <div className="app">
      <h1>#todo</h1>
      <Tabs filter={filter} setFilter={setFilter} />

      {(filter === "All" || filter === "Active") && (
        <TodoForm addTask={addTask} />
      )}

      <TodoList
        tasks={filteredTasks}
        filter={filter}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        deleteAllCompleted={deleteAllCompleted}
      />
    </div>
  );
}

export default App;

