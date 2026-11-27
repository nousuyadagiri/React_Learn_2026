import React, { useState } from "react";

const enhancedComponent = (OriginalComponent, incrementNumber) => {
  const NewComponent = () => {
    const [count, setCount] = useState(0);

    const incrementCount = () => {
      setCount(count + incrementNumber);
    };

    return <OriginalComponent name={count} incrementCount={incrementCount} />;
  };

  return NewComponent;
};

export default enhancedComponent;
