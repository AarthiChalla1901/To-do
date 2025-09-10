import { useState } from 'react';
import '../styles/Add.css';
const Add = ({onSubmit}) => {
  const [task,setTask]=useState('')
  const handleSubmit=(e)=>{
    e.preventDefault();
    if(task.trim() !=='')
    {
      onSubmit(task);
      setTask('');
    }
  };
  return (
    <div className='add-task'>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Enter the task</label><br/>
        <input type='text' id='name' name='name' value={task} onChange={(e)=>setTask(e.target.value)}/><br />
        <button type='submt'>Submit</button>
      </form>
        
    </div>
  )
}

export default Add