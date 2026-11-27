import React from "react";
import useCounter from "./useCounter";

const SecondCounter = () => {
  const [count, increaseCount, decreaseCount, reset] = useCounter(10);
  return (
    <>
      <h1>SecondCounter== {count}</h1>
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

export default SecondCounter;
