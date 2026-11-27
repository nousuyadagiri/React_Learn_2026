import React, { useContext } from "react";
import UserContext from "../context/UserContext";

function Profile() {
  const { user } = useContext(UserContext);

  if (!user) return <h1>Not logged in </h1>;
  return (
    <div>
      <h1>Profile Details</h1>

      <p>Name : {user.username}</p>
      <p>Password : {user.password}</p>
      <h1>User Logged in 😎</h1>
    </div>
  );
}

export default Profile;
