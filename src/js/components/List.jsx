import React, { useState } from "react";

const List = () => {
  const [todos, setTodos] = useState([
    { done: false, title: "Make the bed", id: Date.now() + 1 },
    { done: false, title: "Wash my hands", id: Date.now() + 2 },
    { done: false, title: "Eat", id: Date.now() + 3 },
    { done: false, title: "Walk the dog", id: Date.now() + 4 },
  ]);

  const [taskInput, setTaskInput] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (taskInput.trim() === "") return;

    const newTask = {
      title: taskInput,
      done: false,
      id: Date.now(),
    };

    setTodos([...todos, newTask]);
    setTaskInput("");
  };

  const deleteTask = (taskId) => {
    setTodos(todos.filter((task) => task.id !== taskId));
  };

  const pendingTasks = todos.filter((task) => !task.done).length;

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>

        <form onSubmit={handleFormSubmit}>
          <input
            autoFocus
            className="new-todo"
            placeholder="What needs to be done?"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
        </form>
      </header>

      <section className="main">
        {todos.length === 0 ? (
          <p className="text-center mt-3">No hay tareas, añadir tareas</p>
        ) : (
          <ul className="todo-list">
            {todos.map((task) => (
              <li key={task.id}>
                <div className="view">
                  <label>{task.title}</label>
                  <button
                    className="destroy"
                    onClick={() => deleteTask(task.id)}
                  ></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="footer">
        <span className="todo-count">
          <strong>{pendingTasks}</strong>{" "}
          {pendingTasks === 1 ? "item" : "items"} left
        </span>
      </footer>
    </section>
  );
};

export default List;
