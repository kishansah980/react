import React,{useState} from "react"

function App(){
  const[show, setShow] = useState(false);
  function Change(){
    setShow(!show)
  }
  return(
    <>
    <input
    type={show ? "text" :"password"}
    placeholder="Enter your password"
    >
    </input> <br></br>
    <button onClick={Change} >SHOW</button>
    </>
  )

}
export default App