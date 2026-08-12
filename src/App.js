
import './App.css';
import React, { useState, useEffect} from 'react';

function App() {

  const [ task, setTask] = useState(() => {
    const savedTask = localStorage.getItem("myTasks");
    return savedTask ? JSON.parse(savedTask) : [];
  });


  const [ title, setTitle] = useState('');
  const [ time, setTime] = useState('Day');

  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(task));
  }, [task]);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim())
    return;

    const newTask = {
      id: Date.now(),
      title: title,
      time: time
    };
    
    setTask([...task, newTask]);
    setTitle('');


  };

  const handleDelete = (id) => {
    setTask(task.filter((item) => item.id !== id));
  };

  return (
    <>
      <h1>Remeber You daily tasks</h1>
      <form onSubmit={handleSubmit}>
        <input type="text"
          placeholder="Your task"
          value={title}
          onChange={(e) =>
          setTitle(e.target.value)}
          >
        </input>
        <select
        value={time}
        onChange={(e) =>
        setTime(e.target.value)}
        >
          <option value="Day">Day</option>
          <option value="Evening">Evening</option>
        </select>
        <button type="submit">
          submit
        </button>
      </form>

      {task.map((item) =>(
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.time}</p>
          <button onClick={() => handleDelete(item.id)}>Delete</button>

        </div>
      ))}
    </>
  );
}

export default App;
