import React,{useState} from "react"

function App(){
  const [users, setUsers] = useState([
 { id: 1, name: "A" },
 { id: 2, name: "B" }
]);
function updateUser(){
  const updateUsers = users.map((user)=>
    user.id===2 ? {...user,name:"updated"} : user
  );
  setUsers(updateUsers);
}
  return(
    <>
    <h2>User List</h2>
    {
      users.map((user)=>(
        <h3 key={user.id}>{user.id}-{user.name}</h3>
      ))
    }
    <button onClick={updateUser}>Update</button>
    </>
  )

}
export default App