import { useState } from "react";
import "./App.css";

export default function App() {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Low");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task) return;
    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: task,
        dueDate,
        priority,
        completed: false,
      },
    ]);
    setTask("");
    setDueDate("");
    setPriority("Low");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress =
    tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100;

  return (
    <div className="container">
      <h1>📝 Task Management Dashboard</h1>

      <div className="card">
        <input
          placeholder="Enter task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="progress-box">
        <div className="progress-text">
          Progress: {Math.round(progress)}%
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <ul className="task-list">
        {tasks.map((t) => (
          <li key={t.id} className={t.completed ? "done" : ""}>
            <div>
              <strong>{t.title}</strong>
              <p>📅 {t.dueDate || "No date"}</p>
              <span className={`badge ${t.priority.toLowerCase()}`}>
                {t.priority}
              </span>
            </div>
            <div className="actions">
              <button onClick={() => toggleTask(t.id)}>
                {t.completed ? "Undo" : "Done"}
              </button>
              <button className="delete" onClick={() => deleteTask(t.id)}>
                ✕
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
