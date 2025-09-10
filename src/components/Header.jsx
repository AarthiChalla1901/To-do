import { useState } from 'react';
import '../styles/Header.css';
import Update from './Update';
import View from './View';
import Add from './Add';

const Header = ({setActivePage}) => {
  return (
    <>
    <div className='Header-buttons'>
    <button onClick={()=>setActivePage('add')}>Add a Task</button>
    <button onClick={()=>setActivePage('all')}>All Tasks</button>
    <button onClick={()=>setActivePage('update')}>Update a Task</button>
    </div>
    </>
    
  )
}

export default Header