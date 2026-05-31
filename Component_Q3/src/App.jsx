import React from 'react'

function App(){
  const students = [
  { id: 1, name: "Aman", marks: 85, course: "BCA", attendance: 92 },
  { id: 2, name: "Riya", marks: 45, course: "BCA", attendance: 78 },
  { id: 3, name: "Karan", marks: 72, course: "BBA", attendance: 55 },
  { id: 4, name: "Neha", marks: 30, course: "BCA", attendance: 95 },
  { id: 5, name: "Arjun", marks: 92, course: "BBA", attendance: 40 },
  { id: 6, name: "Sonia", marks: 55, course: "BCA", attendance: 65 }
];

return(
  <>
  <table border="1">
    <thead>
      <tr>
        <th>NAME</th>
        <th>Course</th>
        <th>Attendence</th>
        <th>Final status</th>
      </tr>
    </thead>
<tbody>
  {
    students.map((student)=>(
      <tr>
        <td>{student.name}</td>
        <td>{student.course}</td>
        <td>{student.attendance}</td>
        <td style={{color: student.marks > 50 ? student.attendance > 60 ? "Green" : "orange" : "black"}}>
          {
            student.marks > 50 ? student.attendance > 60 ? "PASS" : "Attendence Shortage" : "Fail"
          }
          
        </td>
      </tr>
    ))
  }
</tbody>
  </table>
  <div 
  style={{border: "2px solid black"}}
  >
    <h3>Stastics</h3>
    <h3>Total Students:{students.length}</h3>
  <h3>
    Class Average: {  
    (students.reduce((total,student)=> total + student.marks,0)/students.length).toFixed(2)
     }</h3>
</div>

<div style={{border:"2px solid black"}}>
  <h2>Dean's List</h2>
  {
    students.filter((student)=> student.marks > 85).map((student)=>(
      <h3 key={student.id} > {student.name}</h3>
    ))
  }
</div>

<div style={{border:"2px solid black"}}>
  <h3>BCA honors </h3>
  {
    students.filter((student)=>student.course ==="BCA" && student.marks > 50).map((student)=>(
      <h3>{student.name} - {student.marks}</h3>
    ))
  }
</div>
  </>
)

}
export default App