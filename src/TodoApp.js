
import React, { useState } from 'react';

const TodoApp = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React', status: 'inprogress' },
    { id: 2, text: 'Build a to-do app', status: 'todo' },
    { id: 3, text: 'Write tests', status: 'completed' },
  ]);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  const total = tasks.length;
  const inProgressCount = tasks.filter((t) => t.status === 'inprogress').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  const inProgressPct = total ? Math.round((inProgressCount / total) * 100) : 0;
  const completedPct = total ? Math.round((completedCount / total) * 100) : 0;

  const addTask = () => {
    const text = newTask.trim();
    if (!text) return;
    const newItem = { id: Date.now(), text, status: 'todo' };
    setTasks([newItem, ...tasks]);
    setNewTask('');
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
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // Simple inline styles
  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    padding: 20,
    maxWidth: 700,
    margin: '0 auto',
  };
  const barStyle = { display: 'flex', gap: 8, marginBottom: 16 };
  const inputStyle = {
    flex: 1,
    padding: '10px 12px',
    fontSize: 14,
    borderRadius: 6,
    border: '1px solid #ccc',
  };
  const buttonStyle = {
    padding: '10px 12px',
    borderRadius: 6,
    border: 'none',
    background: '#007bff',
    color: '#fff',
    cursor: 'pointer',
  };
  const progressContainerStyle = { margin: '16px 0' };
  const progressBarWrap = {
    height: 12,
    width: '100%',
    background: '#e9ecef',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 6,
    marginBottom: 6,
  };
  const progressBarFill = { height: '100%', width: '0%', transition: 'width 0.3s ease' };
  const barLabel = { fontSize: 12, color: '#555' };
  const listStyle = { listStyle: 'none', padding: 0, margin: 0 };
  const taskItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 0',
    borderBottom: '1px solid #eee',
  };
  const taskTextStyle = { flex: 1 };
  const editInputStyle = {
    padding: '6px 8px',
    fontSize: 14,
    borderRadius: 4,
    border: '1px solid #ccc',
    minWidth: 200,
  };
  const statusLabelStyle = { fontSize: 12, color: '#888', marginLeft: 6 };

  const inProgWidth = `${inProgressPct}%`;
  const compWidth = `${completedPct}%`;

  return (
    <div style={containerStyle}>
      <h2>To-Do List</h2>

      <div style={barStyle}>
        <input
          style={inputStyle}
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') addTask();
          }}
        />
        <button style={buttonStyle} onClick={addTask}>
          Add Task
        </button>
      </div>

      <div style={progressContainerStyle}>
        <div style={barLabel}>
          In Progress: {inProgressCount} / {total}
        </div>
        <div style={progressBarWrap}>
          <div
            style={{
              ...progressBarFill,
              width: inProgWidth,
              background: '#f0ad4e',
            }}
          />
        </div>


<div style={barLabel}>
          Completed: {completedCount} / {total}
        </div>
        <div style={progressBarWrap}>
          <div
            style={{
              ...progressBarFill,
              width: compWidth,
              background: '#5cb85c',
            }}
          />
        </div>
      </div>

      <ul style={listStyle}>
        {tasks.map((task) => (
          <li key={task.id} style={taskItemStyle}>
            {editingId === task.id ? (
              <input
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') saveEdit(task.id);
                }}
                style={editInputStyle}
              />
            ) : (
              <span style={taskTextStyle}>{task.text}</span>
            )}
            <span style={statusLabelStyle}>[{task.status}]</span>

            {editingId === task.id ? (
              <>
                <button onClick={() => saveEdit(task.id)} style={buttonStyle}>
                  Save
                </button>
                <button onClick={cancelEdit} style={buttonStyle}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button onClick={() => startEditing(task.id, task.text)} style={buttonStyle}>
                  Edit
                </button>
                <button onClick={() => updateStatus(task.id, 'inprogress')} style={buttonStyle}>
                  In Progress
                </button>
                <button onClick={() => updateStatus(task.id, 'completed')} style={buttonStyle}>
                  Complete
                </button>
                <button onClick={() => deleteTask(task.id)} style={buttonStyle}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;

