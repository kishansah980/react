import React, { use, useState } from 'react'
import {Routes,Route, useSearchParams} from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
//home login
function App() {
  let [isLoggedIn,setIsLoggedIn] 
  = useState(localStorage.getItem("islogin") == "true" 
  ? true : false)

  return (
    <>
      <Routes>
        <Route path="/" element={ isLoggedIn  ? <Home  setLogin={setIsLoggedIn} /> : <h1>Do login first</h1>} />
        <Route path="/login" element={ isLoggedIn == false ? <Login setLogin={setIsLoggedIn} /> : <Home  setLogin={setIsLoggedIn} />  } />
      </Routes>
    </>
  )
}

export default App
