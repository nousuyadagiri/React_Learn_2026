import React, { useContext } from "react";
import { UserContext } from "./UserContext";
import { MainContext } from "./MainContext";

const SubChildComponent = () => {
  const data = useContext(UserContext);
  const mainData = useContext(MainContext);

  const { firstName, lastName, email } = data;
  const { firstName1, lastName1, email1 } = mainData;
  return (
    <>
      <div>
        <h3>Sub Child Component</h3>
        <div>Name: {firstName}</div>
        <div>Lastname: {lastName}</div>
        <div>Email: {email}</div>
      </div>
      <div>
        <h3>Sub Child Component1</h3>
        <div>Name: {firstName1}</div>
        <div>Lastname: {lastName1}</div>
        <div>Email: {email1}</div>
      </div>
    </>
  );
};

export default SubChildComponent;
