import React,{useState} from "react"
function App(){
  const [text, setText] = useState("");
  
  return (
    <>
    <input
    type="text"
    value={text}
    onChange={(e)=>setText(e.target.value)}
    ></input>
    <h2>{text}</h2>
    </>
  )

}
export default App