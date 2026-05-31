import React,{useState} from "react"

function App(){
  const [task,setTask] = useState({
    title:"Learn React", completed: false
  });
  function changeStatus(){
    setTask({...task, completed: !task.completed});
  }
  return(
    <>
    <h2>
      {task.title}-{task.completed ? "Completed" : "Pending"}
    </h2>
    <button onClick={changeStatus}>Click</button>
    </>
  )

}
export default App