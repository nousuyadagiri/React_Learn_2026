import React, { useState } from "react";

const initialState = "false";

const Example1 = () => {
  const [toggleText, setToggleText] = useState(initialState);
  const showToggledText = () => {
    setToggleText(!toggleText);
    console.log(toggleText);
  };
  return (
    <>
      <h1>useState Example1</h1>
      {toggleText ? <p>Hello Nousu</p> : <p>BYe Nousu</p>}
      <button onClick={showToggledText}>Button</button>
    </>
  );
  
};

export default Example1;
