import { useEffect, useState } from 'react';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/tasks')
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });

    const newTask = await res.json();
    setTasks([...tasks, newTask]);
    setTitle('');
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'DELETE'
    });

    setTasks(tasks.filter(task => task.id !== id));
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditingTitle(task.title);
  };

  const saveEdit = async (id) => {
    const res = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: editingTitle })
    });

    const updatedTask = await res.json();

    setTasks(tasks.map(task =>
      task.id === id ? updatedTask : task
    ));

    setEditingId(null);
    setEditingTitle('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center">Task Manager</h2>

        <form onSubmit={addTask} className="flex gap-2 mb-4">
          <input
            className="flex-1 border p-2 rounded"
            placeholder="New task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button className="bg-blue-600 text-white px-4 rounded">
            Add
          </button>
        </form>

        <ul>
          {tasks.map(task => (
            <li
              key={task.id}
              className="flex justify-between items-center mb-2 border-b pb-2"
            >
              {editingId === task.id ? (
                <>
                  <input
                    className="border p-1 rounded flex-1 mr-2"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                  />
                  <button
                    onClick={() => saveEdit(task.id)}
                    className="text-green-600 mr-2"
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span>{task.title}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(task)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
