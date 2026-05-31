import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login({setLogin}) {
    let [username,setUsername] = useState('')
    let [password,setPassword] = useState('')
    let navigate = useNavigate()

    let getLogin = () =>{
        if(username=="shaan" && password=="1234"){
            setLogin(true)
            localStorage.setItem("islogin","true")
            navigate("/")
        }
    }
  return (
    <div>
      username : <input onChange={(e)=>setUsername(e.target.value)}  type="text" />
      password : <input onChange={(e)=>setPassword(e.target.value)} type="password"  />
      <button onClick={getLogin}  >Login</button>
    </div>
  )
}

export default Login
