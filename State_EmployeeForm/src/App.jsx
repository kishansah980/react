import React, { useState } from "react";

function EmployeeForm() {

  const [emp, setEmp] = useState({
    name: "",
    department: "",
    salary: ""
  });

  const [data, setData] = useState(null);

  function handleChange(e) {
    setEmp({
      ...emp,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setData(emp);
  }

  function handleReset() {

    setEmp({
      name: "",
      department: "",
      salary: ""
    });

    setData(null);
  }

  return (
    <>
      <h2>Employee Form</h2>

      <form>

        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={emp.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={emp.department}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={emp.salary}
          onChange={handleChange}
        />
        <br /><br />

        <button onClick={handleSubmit}>
          Submit
        </button>

        <button
          type="button"
          onClick={handleReset}
        >
          Reset
        </button>

      </form>

      {
        data && (
          <div>
            <h3>Employee Details</h3>

            <p>Name: {data.name}</p>
            <p>Department: {data.department}</p>
            <p>Salary: {data.salary}</p>
          </div>
        )
      }

    </>
  );
}

export default EmployeeForm;