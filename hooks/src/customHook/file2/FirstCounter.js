import React from "react";
import useCounter from "./useCounter";

const FirstCounter = () => {
  const [count, increaseCount, decreaseCount, reset] = useCounter();

  return (
    <>
      <h1>FirstCounter== {count}</h1>
      <br></br>
      <button type="button" onClick={() => increaseCount()}>
        Increase
      </button>
      <button type="button" onClick={() => decreaseCount()}>
        Decrease
      </button>
      <button type="button" onClick={() => reset()}>
        Reset
      </button>
    </>
  );
};

export default FirstCounter;
