import React, { useState } from "react";

function App() {

  // state
  const [text, setText] = useState("");

  // input handler
  function handleChange(e) {

    // stop after 20 characters
    if (e.target.value.length <= 20) {

      setText(e.target.value);

    }

  }

  return (

    <>

      <h2>
        Character Limit Input
      </h2>

      <input

        type="text"

        value={text}

        onChange={handleChange}

        placeholder="Max 20 characters"

      />

      <h3>

        Characters:
        {text.length}/20

      </h3>

      {

        text.length === 20

          ?

          <h3 style={{ color: "red" }}>

            Character limit reached!

          </h3>

          :

          null

      }

    </>

  );

}

export default App;