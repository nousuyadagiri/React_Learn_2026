import React, { lazy, Suspense, useState } from "react";

const LazyComponent = lazy(() => import("./LazyForm"));

const LazyLoading = () => {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h3 className="text-3xl mb-5">LazyLoading Page</h3>
      <button className="px-3 py-2 bg-white text-black rounded-lg mb-10" onClick={() => setShow(!show)}>SHOW FORM</button>

      {show && (
        <Suspense>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
};

export default LazyLoading;
