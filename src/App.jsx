import { useState } from "react";
import Image from "./components/Image";
import Toggle from "./assets/Toggle_img.svg";
import Dark from "./assets/Toggle_dark.svg";
import Input from "./components/Input";
import { useEffect } from 'react';


function App() {
  
  const [darkMode , setDarkMode] = useState(true);
  const [toggle , setToggle] = useState(false);
  const [todo , setTodo] = useState([]);
  const [task , setTask] = useState("");

  function addTasks () {
    if(task.trim() === "") return;
  setTodo(prev =>{
    const next = [...prev, {id: crypto.randomUUID(),text: task , completed:false}]
    localStorage.setItem("tasks" , JSON.stringify(next));
    return next
  })
  setTask("")
  }

  function handleSetDarkMode () {
    setDarkMode(!darkMode);
  }

  function toggleCheck (id) {
    const updated = todo.map(item => 
    item.id === id ? {...item , completed : !item.completed}: item)
    setTodo(updated)
  }

  function capitalizeFirstLetter (str) {
    if(!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1)
  }

  function removeTasks (id) {
    const removed = todo.filter(item => item.id !== id);
    localStorage.setItem("tasks" , JSON.stringify(removed))
    setTodo(removed)
  }
  
  useEffect(() => {
  const stored = JSON.parse(localStorage.getItem("tasks")) ;
  if(stored){
    setTodo(stored)
  }
  } , [])

  return (
    <div className= {darkMode ?  "main" : "dark"}>
      <div className="backGround">

     <div className="header">
      <h1>TODO</h1>
     <button className="moon" onClick={handleSetDarkMode}>
     {!toggle ? <Image img_url={Toggle} alt="toggle" width={20} height={20}/> :
      <Image img_url={Dark} alt="toggle" width={20} height={20}/>}
     </button>
      </div>
      
      <div className={darkMode ? "todo" : "dark-todo"}>
      <Input keyDown={(e) => {
        if(e.key === `Enter`){
          addTasks()
        }
      }} 
      value={task} onChange={(e) => setTask(e.target.value)}
      className={darkMode ? "todo-input" : "dark-todo-input"} type="text" placeholder="Create a new todo" /> 
      <button className="create-btn" onClick={addTasks}>Done</button>
      </div>

     </div>
     <div >
     <div className="tasks">

{todo.length > 0  && (
  <div className={darkMode ? "task-list" : "dark-task-list"}>
  {todo.map((item) => {
  return (
    
      <div className="bot-box" key={item.id}> 
    <div className="bot-box-one">
      <Input 
      className="checkbox"
      type="checkbox"
      checked={item.completed}
      onChange={() => toggleCheck(item.id)}
      />
      <p className={item.completed ? "line-through" : "line"}>
      {capitalizeFirstLetter(item.text)}
      </p>
    </div>

    <div className="bot-box-two">
      <button onClick={() => {
        if(!item.completed === false) {
          removeTasks(item.id)
        }
      }}>X</button>
    </div>

    </div>
  )
})}
  </div>
)}
<div className="footer">
<div><p>{todo.length} tasks left</p></div>

<div>
<p>All</p>
<p>Active</p>
<p>Completed</p>
</div>

<div><p>Clear Completed</p></div>

</div>

<div className="last-text">Drag and drop to reorder list</div>
</div>

     </div>
    </div>
    
  )
  
}

export default App

