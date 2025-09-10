
import { useState } from 'react'
import './App.css'
import Add from './components/Add'
import Header from './components/Header'
import Update from './components/Update'
import View from './components/View'

function App() {
  const [activePage,setActivePage]=useState('all');
  const [tasks,setTasks] = useState([]);
  const [success, setSuccess] = useState(false);
  const [updated, setUpdated] = useState(false);
  const handleAddTasks = (taskName) =>
  {
    const newTask = {
      id:tasks.length+1,
      name:taskName,
      status:'pending'
    }
    setTasks([...tasks,newTask]);
    setSuccess(true);
    setActivePage('all');
  };

  return (
    <>
    <Header setActivePage={(page) => {
        setActivePage(page);
        setSuccess(false);
        setUpdated(false); // reset success when switching pages
      }} />
    {activePage==='add' && <Add onSubmit={handleAddTasks}/>}
    {activePage==='all' && <View tasks={tasks} success={success} updated={updated} setTasks={setTasks}/> }
    {activePage==='update' && <Update tasks={tasks} setTasks={setTasks} setUpdated={setUpdated} setActivePage={setActivePage}/>}

    </>
  )
}

export default App
