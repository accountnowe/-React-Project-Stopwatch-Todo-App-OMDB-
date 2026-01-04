import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from "react";

const App = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React", status: "inprogress" },
    { id: 2, text: "Build a to-do app", status: "todo" },
    { id: 3, text: "Write tests", status: "completed" },
  ]);
  const [newTask, setNewTask] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  const total = tasks.length;
  const inProgressCount = tasks.filter((t) => t.status === "inprogress").length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;

  const inProgressPct = total ? Math.round((inProgressCount / total) * 100) : 0;
  const completedPct = total ? Math.round((completedCount / total) * 100) : 0;

  const addTask = () => {
    const text = newTask.trim();
    if (!text) return;
    const newItem = { id: Date.now(), text, status: "todo" };
    setTasks([newItem, ...tasks]);
    setNewTask("");
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    const trimmed = editingText.trim();
    if (!trimmed) return;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, text: trimmed } : t)));
    setEditingId(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">📋 To-Do List</h2>

      
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTask();
          }}
        />
        <button className="btn btn-primary" onClick={addTask}>
          Add Task
        </button>
      </div>

      
      <div className="mb-4">
        <p>
          In Progress: {inProgressCount} / {total}
        </p>
        <div className="progress mb-3">
          <div
            className="progress-bar bg-warning"
            style={{ width: `${inProgressPct}%` }}
          />
        </div>

        <p>
          Completed: {completedCount} / {total}
        </p>
        <div className="progress">
          <div
            className="progress-bar bg-success"
            style={{ width: `${completedPct}%` }}
          />
        </div>
      </div>

      
      <ul className="list-group">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center flex-grow-1 me-2">
              {editingId === task.id ? (
                <input
                  type="text"
                  className="form-control me-2"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(task.id);
                  }}
                />
              ) : (
                <span className="me-2">{task.text}</span>
              )}
              <small className="text-muted">[{task.status}]</small>
            </div>

            <div className="btn-group">
              {editingId === task.id ? (
                <>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => saveEdit(task.id)}
                  >
                    Save
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => startEditing(task.id, task.text)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-outline-warning btn-sm"
                    onClick={() => updateStatus(task.id, "inprogress")}
                  >
                    In Progress
                  </button>
                  <button
                    className="btn btn-outline-success btn-sm"
                    onClick={() => updateStatus(task.id, "completed")}
                  >
                    Complete
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
