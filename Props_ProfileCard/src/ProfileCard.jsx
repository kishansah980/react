import React from "react";

function ProfileCard(props) {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
        width: "200px"
      }}
    >
      <h3>{props.name}</h3>

      <p>Age: {props.age}</p>

      <p
        style={{
          color: props.isOnline ? "green" : "gray"
        }}
      >
        {props.isOnline ? "Online" : "Offline"}
      </p>
    </div>
  );
}

export default ProfileCard;