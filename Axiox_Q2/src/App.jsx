import axios from  'axios'
import React,{useEffect} from 'react'

function App(){
  function registerUser(userData){
    if(!userData.name || !userData.email || !userData.password || !userData.email.includes("@") || userData.password.length < 6 ){
      console.log("invalid input data");
      return;
    }
    console.log("RegisterUSer....");
  axios.post("https://jsonplaceholder.typicode.com/users",userData)
  .then((res)=> console.log("User registered successfully:", res.data))
  .catch((e)=> console.log("Register Failed:", e.message));
}

//auto run 
useEffect(()=>{
  registerUser({
    name:"Alice", email:"alice@example.com",password:"secure123"
  });
},[]);
// return(
//   <>
//   <h2>Check Console</h2>
//   </>
// );
}
export default App;
