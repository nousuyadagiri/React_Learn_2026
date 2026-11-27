import React, { useState } from "react";
import useCustomeHook from "./useCustomeHook";

const Exmaple2 = () => {
  const [count, setCount] = useState(0);

  useCustomeHook(count);
  return (
    <>
      <button onClick={() => setCount(count + 1)}>count - {count}</button>
    </>
  );
};

export default Exmaple2;
