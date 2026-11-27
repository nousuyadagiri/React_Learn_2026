import React, { useEffect, useRef, useState } from "react";

const Example1 = () => {
  const [username, setUsername] = useState("");
  const renderCount = useRef(1);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
    // console.log(renderCount)
  });

  return (
    <>
      <input
        type="text"
        id="username"
        name="username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <h1>Typing: {username}</h1>
      <p>Component rendered {renderCount.current} times</p>
    </>
  );
};

export default Example1;
