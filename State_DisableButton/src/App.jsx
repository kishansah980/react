import React, { useState } from "react";

function App() {

  const [disabled, setDisabled] = useState(false);

  function handleClick() {
    setDisabled(true);
  }

  return (
    <>
      <button
        onClick={handleClick}
        disabled={disabled}
      >
        Click Me
      </button>
    </>
  );
}

export default App;