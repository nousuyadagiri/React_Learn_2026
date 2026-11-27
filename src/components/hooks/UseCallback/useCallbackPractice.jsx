import React, { useCallback, useState } from "react";

import Header from "./Header";
import Example from "./UseReducer";

const UseCallBackPractice = () => {
  const [count, setCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // if we pass the any value inside the array the header component re-render again and again
  const toggleLogin = useCallback(() => {
    setIsLoggedIn((prev) => !prev);
  }, []);
  return (
    <div>
      <h1>App Component count: {count}</h1>
      {/* here passing the function prop so this component re-render when increase the count that is why i am using the useCallback function */}
      <Header newFn={toggleLogin} isLoggedIn={isLoggedIn} />
      <Example />
      <button style={{ marginTop: "10px" }} onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};

export default UseCallBackPractice;
