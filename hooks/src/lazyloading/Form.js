import React, { useRef } from "react";

const Form = () => {
  const targetElement = useRef();

  const Focus = () => {
    targetElement.current.focus();
  };
  return (
    <div
      style={{
        background: "#f2e7e7",
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #eff0f6",
        display: "flex",
        flexDirection: "column",
        width: "350px",
        gap: "10px",
      }}
    >
      <input ref={targetElement} type="text" placeholder="enter name" />
      <input type="text" placeholder="enter password" />
      <button type="button" onClick={() => Focus()}>
        submit
      </button>
    </div>
  );
};

export default Form;
