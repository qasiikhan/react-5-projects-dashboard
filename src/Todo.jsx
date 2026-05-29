import React, { useState } from 'react';

function TodoList() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (taskInput.trim() !== "") {
      setTasks([...tasks, taskInput]);
      setTaskInput("");
    }
  };

  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px', fontFamily: 'Arial, sans-serif', color: '#333' }}>
      <h2 style={{ color: '#007bff' }}>📝 Project 1: Todo List App</h2>
      <p style={{ color: '#666' }}>Web Engineering Group 4 Project</p>
      
      <div style={{ margin: '20px 0' }}>
        <input 
          type="text" 
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Naya task yahan likhein..."
          style={{ padding: '12px', width: '280px', fontSize: '16px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button onClick={addTask} style={{ padding: '12px 24px', fontSize: '16px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
          Add Task
        </button>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0, marginTop: '20px' }}>
        {tasks.map((task, index) => (
          <li key={index} style={{ backgroundColor: '#f8f9fa', padding: '12px', width: '380px', margin: '8px auto', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: '5px solid #007bff' }}>
            <span style={{ fontSize: '16px', fontWeight: '500' }}>{task}</span>
            <button onClick={() => deleteTask(index)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '6px 12px', cursor: 'pointer', borderRadius: '4px', fontWeight: 'bold' }}>
              ❌ Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;