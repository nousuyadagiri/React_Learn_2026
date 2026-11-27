import React, { useState } from "react";
import { lazy, Suspense } from "react";

const Form = lazy(() => import("./Form"));

const LazyComponent = () => {
  const [show, setShow] = useState(false);
  return (
    <>
      <h1>Lazy Load Component</h1>
      <button onClick={() => setShow(true)}>Open Form</button>

      {show === true && (
        <Suspense>
          <Form />
        </Suspense>
      )}
    </>
  );
};

export default LazyComponent;
