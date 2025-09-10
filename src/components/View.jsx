import '../styles/View.css';
const View = ({tasks,setTasks,success,updated}) => {
  if (success) {
    return <h1>Task added successfully ✅<br/>You can check your tasks by clicking All Tasks</h1>;
  }
  if (updated) {
    return <h1>Task updated successfully ✅<br/>You can check your tasks by clicking All Tasks</h1>;
  }
  if(!tasks || tasks.length===0)
  {
    return <p>No tasks yet</p>
  }
  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");
    if (confirmed) {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Task ID</th>
            <th>Task Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t)=>(
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.name}</td>
              <td>{t.status}</td>
              <td>
                <button onClick={()=>handleDelete(t.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default View