'use client';

import { useState } from 'react';

export default function TaskTracker() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();

    if (taskTitle.trim() === '') {
      setErrorMessage('Task title cannot be empty!');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskTitle('');
    setErrorMessage('');
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '40px auto',
        padding: '30px',
        backgroundColor: '#ffffff',
        border: '2px solid #333333',
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
        color: '#000000',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
      }}
    >
      <h2 style={{ marginTop: 0 }}>Prefinal Lab: Simple Task Tracker</h2>

      <form onSubmit={handleAddTask} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Enter a task..."
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          style={{
            padding: '10px',
            width: '70%',
            marginRight: '8px',
            border: '1px solid #999',
            borderRadius: '4px',
            fontSize: '16px',
            color: '#000',
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 16px',
            cursor: 'pointer',
            backgroundColor: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
          }}
        >
          Add Task
        </button>
      </form>

      {errorMessage && (
        <p style={{ color: '#d32f2f', fontWeight: 'bold' }}>{errorMessage}</p>
      )}

      <h3>My Tasks</h3>

      {tasks.length === 0 ? (
        <p style={{ color: '#555' }}>
          No tasks added yet. Start by creating one above!
        </p>
      ) : (
        <ul style={{ listStyleType: 'none', padding: 0 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 8px',
                borderBottom: '1px solid #ddd',
              }}
            >
              <span
                onClick={() => toggleTask(task.id)}
                style={{
                  textDecoration: task.completed ? 'line-through' : 'none',
                  cursor: 'pointer',
                  color: task.completed ? '#888' : '#000',
                  fontSize: '18px',
                  flex: 1,
                }}
              >
                {task.title}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  padding: '6px 12px',
                  cursor: 'pointer',
                  backgroundColor: '#ff4d4f',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
