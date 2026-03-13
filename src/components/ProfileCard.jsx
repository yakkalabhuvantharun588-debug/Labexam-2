import React from "react";

function ProfileCard(props) {

  const message = `Customer ${props.name} lives in ${props.city}`;

  return (
    <div>
      <h3>Customer Details</h3>
      <p>Name: {props.name}</p>
      <p>Email: {props.email}</p>
      <p>City: {props.city}</p>
      <p>{message}</p>
    </div>
  );
}

export default ProfileCard;