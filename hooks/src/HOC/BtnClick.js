import React from "react";
import enhancedComponent from "./enhancedComponent";

const BtnClick = (props) => {
  return (
    <div>
      <button onClick={props.incrementCount}>
        {props.name} clicked {props.count} times
      </button>
    </div>
  );
};
export default enhancedComponent(BtnClick, 5);
