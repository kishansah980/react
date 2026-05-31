import React from 'react'
import { useNavigate } from 'react-router-dom'

function Home({setLogin}) {
    let navigate = useNavigate()

    let getLogout = () =>{
        setLogin(false)
        localStorage.setItem("islogin","false")
        navigate("/login")
    }
    
  return (
    <div>
      <h1>This is HOME page</h1>
      <button onClick={getLogout} >Logout</button>
    </div>
  )
}

export default Home
