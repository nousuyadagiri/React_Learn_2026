import React, { useEffect, useRef, useState } from "react";

const Example2 = () => {
  const [username, setUsername] = useState("");
  const inputDom = useRef("");

  useEffect(() => {
    console.log(inputDom);
  });

  const focus = () => {
    inputDom.current.focus();
  };

  return (
    <>
      <input
        ref={inputDom}
        type="text"
        id="username"
        name="uername"
        onChange={(e) => setUsername(e.target.value)}
      />

      <h1>Typing: {username}</h1>

      <button type="button" onClick={focus}>
        Button
      </button>
    </>
  );
};

export default Example2;
