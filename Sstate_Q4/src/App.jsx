import React,{useState} from "react"

function App(){
  const colors = ["blue", "white", "purple", "yellow","black","green"]
  const[color,setColor] = useState("red")
  function colorChange(){
    const Index = Math.floor(Math.random()*colors.length);
    setColor(colors[Index])
  }
return(
  <>
  <div
  style={{
    border:"2px solid black",
    width:"200px",
    height:"200px",
    backgroundColor: color
  }}
  >
    </div>
    <button onClick={colorChange}>Click</button>
  </>
)
}
export default App