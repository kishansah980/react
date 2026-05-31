import React from "react";
// import { Routes, Route } from "react-router-dom";
import { Routes, Route } from 'react-router-dom'

import Login from "./assets/component/login";
import Home from "./assets/component/Home";

function App() {
  return (

    <Routes>
      <Route index element={<Login />} />
      <Route path="/" element={<Login />} />

      <Route path="/home" element={<Home />} />

    </Routes>

  );
}

export default App;