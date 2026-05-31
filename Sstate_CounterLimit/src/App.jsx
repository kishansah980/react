import React, { useState } from "react";

function App() {

  const [count, setCount] = useState(0);

  function increase() {

    if (count < 10) {

      setCount(count + 1);

    }

  }

  function decrease() {

    if (count > 0) {

      setCount(count - 1);

    }

  }

  return (

    <>

      <h1>{count}</h1>

      <button onClick={increase}>
        Incr
      </button>

      <button onClick={decrease}>
        Decr
      </button>

    </>

  );

}

export default App;