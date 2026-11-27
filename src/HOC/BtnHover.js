import React from "react";
import enhancedComponent from "./enhancedComponent";

const BtnHover = (props) => {
  return (
    <div>
      <button onMouseEnter={props.incrementCount}>
        {props.name} Hovered {props.count} times
      </button>
    </div>
  );
};

export default enhancedComponent(BtnHover, 10);
