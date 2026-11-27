import React, { useRef } from "react";

const LazyForm = () => {
  const inputRef = useRef();

  const Focus = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <h3>LazyForm Page</h3>

      <form className="flex flex-col gap-4 bg-zinc-900 border-lg p-4 mt-2">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter here..."
          className="border outline-0 border-gray-500/40 px-3 py-2 rounded-lg focus:ring-1"
        />
        <button
          className="bg-white px-3 py-2 rounded-lg text-black"
          type="button"
          onClick={() => Focus()}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default LazyForm;
