import React from "react";

import axios from "axios";

function App() {

  function submitContactForm() {

    const formData = {

      name: "Kishan",

      email: "kishansah930@gmail.com",

      message: "Hello Sir what going on "

    };

    axios.post(

      "https://formsubmit.co/ajax/kishansah930@gmail.com",

      formData

    )

    .then((res) => {

      console.log(
        "Message Sent Successfully",
        res.data
      );

    })

    .catch((error) => {

      console.log(
        "Error",
        error.message
      );

    });

  }

  return (

    <div>

      <h1>Send Mail</h1>

      <button onClick={submitContactForm}>

        Send Email

      </button>

    </div>

  );
}

export default App;