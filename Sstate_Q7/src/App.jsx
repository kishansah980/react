import React,{useState} from "react"

function App(){
  let quotes = ["hello", "GD Morning", "Try until you pass", "Practice make easy", "Learn learn and learn"]
  const [quo, setQuo] = useState("hy");
  function selecting(){
    const index = Math.floor(Math.random()*quotes.length);
    setQuo(quotes[index]);
  }
  return(
    <>
    <h2>{quo}</h2>
    <button onClick={selecting}>Generate Quote</button>

    </>
  )

}
export default App