import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
	
	let [arr,setArr] = useState([]);
  let[task,setTask] = useState("");
  let handleSubmit = (event) =>
  {
    event.preventDefault();
    if(task === "")
      {
        alert("Please enter a task");
         return; // Prevent adding empty tasks

      }
    setArr([...arr,task])//purane array me new value add ho raha
    setTask(""); // Clear the input field
  }
  let handleChange = (event)=>
  {
    setTask(event.target.value);
  }
  let handleDelete = (index) =>
  {
    setArr(arr.filter((ele,i)=> i!== index));
  }
  return (
    <div className="container">
        <h2>To Do App</h2>
      
        <form onSubmit={()=>handleSubmit(event)}> 
          <input onChange={()=>handleChange(event)} value ={task} type='text'/>
          <button type='submit' className='add-btn'>Submit</button>
        </form>
        <div className='bottom'>
          {arr.map(
            (str,index)=>
                <div className='card' key={index}>
                    <strong>{str}</strong>
                    <button onClick={()=>handleDelete(index)} className='delete-btn'>Delete</button>
                </div>          
            )}
        </div>

    </div>
  )
}

export default App
