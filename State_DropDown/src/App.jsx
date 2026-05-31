import React, { useState } from "react";

function App() {

  const [courses] = useState([
    "HTML",
    "CSS",
    "JavaScript",
    "React"
  ]);

  const [selected, setSelected] = useState("");

  return (
    <>
      <h2>Select Course</h2>

      <select
        onChange={(e) => setSelected(e.target.value)}
      >
        <option>Select</option>

        {
          courses.map((course, index) => (
            <option key={index}>
              {course}
            </option>
          ))
        }
      </select>

      <h3>
        You selected: {selected}
      </h3>
    </>
  );
}

export default App;