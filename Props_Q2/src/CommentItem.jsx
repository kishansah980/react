import React from "react";

const CommentItem = ({ text }) => {

  return (

    <div
      style={{
        backgroundColor: "lightgray",
        padding: "5px",
        marginBottom: "5px"
      }}
    >

      {text}

    </div>

  );
};

export default CommentItem;