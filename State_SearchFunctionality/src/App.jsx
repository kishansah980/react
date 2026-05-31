import React, { useState } from "react";

function SearchUser() {

  const usersData = [
    { id: 1, name: "Amit Sharma", city: "Delhi" },
    { id: 2, name: "Neha Verma", city: "Mumbai" },
    { id: 3, name: "Rahul Singh", city: "Chandigarh" },
    { id: 4, name: "Priya Mehta", city: "Pune" }
  ];

  const [search, setSearch] = useState("");
  const [users, setUsers] = useState(usersData);

  function handleSearch(e) {

    const value = e.target.value;

    setSearch(value);

    const filteredUsers = usersData.filter((user) =>
      user.name.toLowerCase().includes(
        value.toLowerCase()
      )
    );

    setUsers(filteredUsers);
  }

  return (
    <>
      <h2>Search User</h2>

      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={handleSearch}
      />

      <ul>
        {
          users.map((user) => (
            <li key={user.id}>
              {user.name} - {user.city}
            </li>
          ))
        }
      </ul>
    </>
  );
}

export default SearchUser;