import { useState } from "react";

const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);

  const increaseCount = () => {
    setCount(count + 1);
  };
  const decreaseCount = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(initialValue);
  };
  return [count, increaseCount, decreaseCount, reset];
};

export default useCounter;
