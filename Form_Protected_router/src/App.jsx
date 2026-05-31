import React from 'react';
import { useState, useEffect } from "react";

const App = () => {

  // getting data from localStorage
  const storedData =JSON.parse(window.localStorage.getItem("formdata")) || {};

  // useState
  let [name, setName] = useState(storedData.name || "");
  let [email, setEmail] = useState(storedData.email || "");
  let [isActive, setActive] = useState(storedData.isActive || false);

  // save form data in localStorage
  useEffect(() => {

    window.localStorage.setItem(
      "formdata",
      JSON.stringify({
        name: name,
        email: email,
        isActive: isActive
      })
    );

  }, [name, email, isActive]);

  return (
    <div>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      isActive:
      <input
        type="checkbox"
        checked={isActive}
        onChange={(e) => setActive(e.target.checked)}
      />

    </div>
  );
};

export default App;