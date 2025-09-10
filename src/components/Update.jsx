import { useState } from 'react';
import '../styles/Update.css';

const Update = ({ tasks, setTasks, setUpdated, setActivePage }) => {
  const [taskId, setTaskId] = useState('');
  const [newName, setNewName] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [error, setError] = useState(''); // ✅ error state

  const handleUpdate = (e) => {
    e.preventDefault();

    const id = parseInt(taskId);
    const taskExists = tasks.some((task) => task.id === id);

    if (!taskExists) {
      setError(`❌ No task exists with ID ${taskId}. Please enter a valid ID.`);
      alert(`❌ No task exists with ID ${taskId}. Please enter a valid ID.`);
      return;
    }

    // ✅ clear error if valid
    setError('');

    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            name: newName !== '' ? newName : task.name,
            status: newStatus !== '' ? newStatus : task.status,
          }
        : task
    );

    setTasks(updatedTasks);
    setTaskId('');
    setNewName('');
    setNewStatus('');
    setUpdated(true);
    setActivePage('all'); // go back to All Tasks
  };

  return (
    <div className="update-container">
      <h2>Update Task</h2>
      <form className="update-form" onSubmit={handleUpdate}>
        <label>Enter Task ID:</label>
        <input
          type="number"
          value={taskId}
          onChange={(e) => setTaskId(e.target.value)}
          required
        />
        {/* ✅ inline error message */}
        {error && <p className="error-text">{error}</p>}

        <label>New Task Name (optional):</label>
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />

        <label>New Status:</label>
        <select
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          required
        >
          <option value="">--Select--</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default Update;
