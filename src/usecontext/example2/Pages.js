import React, { useContext } from "react";
import { userContext } from "./UseContext";

const Pages = () => {
  const objData = useContext(userContext);
  const { age, fullName, email } = objData;
  return (
    <>
      <div>
        <h1>This is Page Component</h1>
        <p>{fullName}</p>
        <p>{email}</p>
        <p>{age}</p>
      </div>
    </>
  );
};

export default Pages;
