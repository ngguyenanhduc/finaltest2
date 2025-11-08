import React from "react";

function TodoList({ tasks, filter, toggleTask, deleteTask, deleteAllCompleted }) {
  return (
    <div className="todo-list">
      {tasks.map((task) => (
        <div key={task.id} className="todo-item">
          <input
            type="checkbox"
            checked={!task.active}
            onChange={() => toggleTask(task.id)}
          />
          <span className={!task.active ? "done" : ""}>{task.text}</span>
          {filter === "Completed" && (
            <button className="delete" onClick={() => deleteTask(task.id)}>
              🗑️
            </button>
          )}
        </div>
      ))}

      {filter === "Completed" && tasks.length > 0 && (
        <button className="delete-all" onClick={deleteAllCompleted}>
          🗑 Delete all
        </button>
      )}
    </div>
  );
}

export default TodoList;
