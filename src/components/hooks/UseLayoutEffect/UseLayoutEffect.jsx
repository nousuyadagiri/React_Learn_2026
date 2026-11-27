import React, { useEffect, useLayoutEffect } from "react";

const UseLayoutEffect = () => {
  // its render after DOM render
  useEffect(() => {
    console.log("message from useEffect!");
  }, []);

  //   its render initially before DOM renders
  useLayoutEffect(() => {
    console.log("message from useLayoutEffect!");
  }, []);

  return (
    <>
      <h1>UseLayoutEffect</h1>

      {Array(2000)
        .fill("")
        .map((item, index) => (
          <li key={index}>{Math.pow(Math.random() * 10)}</li>
        ))}
    </>
  );
};

export default UseLayoutEffect;
