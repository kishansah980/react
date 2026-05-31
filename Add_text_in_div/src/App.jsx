import React from 'react'
import {useState, useEffect} from 'react'

function App(){
  let[text,setText]=useState("");
  let[list, setList] = useState(JSON.parse(localStorage.getItem("list")) || []);

  let addHandler=()=>{
    let obj = {
      id : Date.now(),
      text : text
    }
    setList([...list,obj])
    setText("")
  }
  let delHandler=(id)=>{
    let newArr = list.filter(o=>{
      if(o.id == id){
        return false
      }
      return true
    })
    setList(newArr)
  }

  useEffect(()=>{
    localStorage.setItem("list",JSON.stringify(list));
  },[list])


  let editHandler=(id)=>{
    let d = prompt('Enter new value',text)
    let newArr=list.map(v=>{
      if(v.id==id){
        v.text=d
      }
      return v
    })
    setList(newArr)
  }

  return(
    <div>
      <input type="text"
      onChange={(e)=>setText(e.target.value)}
      value={text}
      />
      <button
      onClick={addHandler}
      >Add</button>
      <ul>
        {
          list.map((val,i)=>{
            return <li key={i} id={val.id}>
              <span>{val.text}</span>
              <button onClick={()=>editHandler(val.id)}>Edit</button>
              <button onClick={()=>delHandler(val.id)}>Delete</button>
            </li>
          })
        }
      </ul>
    </div>
  )

}
export default App

