import React from 'react'
import {useState} from 'react'

function App(){
  const [password, setPassword] = useState("");
return(
  <>
  <h1>Password Validator</h1>
  <input
   type="password" 
   placeholder="Enter your password"
   value={password}
   onChange={(e)=>setPassword(e.target.value)}
   />

   <h3
   style={{
    color: password[0] >= "A" && password[0] <= "Z" ? "green": "red"
   }}
   >First Character should be capital letter</h3>

   <h3
   style={{
    color: /[a-z]/.test(password) ? "green" : "red"
   }}
   >Password shold contain lowercase</h3>

   <h3
   style={{
    color: /[0-9]/.test(password) ? "green": "red"
   }}
   >PAssword should contain digit</h3>

   <h3
   style={{
    color:/[!@#$%&*]/.test(password) ? "green": "red"
   }}
   >Password should contain Special character</h3>

  </>
)
}
export default App
