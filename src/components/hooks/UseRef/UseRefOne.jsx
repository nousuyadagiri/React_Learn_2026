import React from "react";

// #useRef: is a React Hook that creates a mutable object whose value persists across renders without causing the component to re-render when it changes.

// useRef stores a value that survives re-renders, and updating it does not trigger a re-render.
// NOTE: useRef remembers the previous value without causing extra renders.

// Example:--->

// Render
// ↓
// State Changes
// ↓
// Component Re-renders
// ↓
// UI Updates

// State is great when the UI needs to change.

// But what if you want to store a value without updating the UI?

// That's exactly what useRef is for.

// #### USES ####
// 1 – Access DOM Element
// 2 – Count Renders
// 3 – Store Previous Value
// 4 – Persist Value Across Renders

// useRef:
// ref.current = value
//       │
//       ▼
// Ref Updated
//       │
//       ▼
// No Re-render
//       │
//       ▼
// UI Stays Same

// Key Takeaway:---->

// Think of useRef as a persistent box that React keeps for your component.

// 📦 useRef stores values between renders.
// 🔄 Updating ref.current does not re-render the component.
// 🎯 It's perfect for DOM access, previous values, timer IDs, and other mutable data that shouldn't affect the UI.

import { useState, useEffect, useRef } from "react";

const UseRefOne = () => {
  const [username, setUsername] = useState("");
  const renderCount = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    renderCount.current = renderCount.current + 1;
  });

  function inputFocus() {
    inputRef.current.focus();
  }

  return (
    <div className="flex flex-col gap-4">
      <h3>UseRefOne Page</h3>
      <p className="max-w-xs truncate">Typing: {username}</p>
      <input
        type="text"
        id="username"
        name="username"
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter here..."
        className="border outline-0 border-gray-500/40 px-3 py-2 rounded-lg"
      />
      <p>Component render: {renderCount.current} times</p>

      <div className="mt-10 flex gap-2 items-center">
        <input
          ref={inputRef}
          placeholder="Enter here"
          className="px-3 py-2 rounded-lg border outline-0 border-gray-500/40 focus:ring-1 focus:ring-emerald-400"
        />

        <button
          className="bg-white px-3 py-2 rounded-lg text-black"
          type="button"
          onClick={() => inputFocus()}
        >
          Focus
        </button>
      </div>
    </div>
  );
};

export default UseRefOne;


// import { useState, useEffect, useRef } from "react";

// const UseRefOne = () => {
//   const [count, setCount] = useState(0);

//   const previousCount = useRef();

//   useEffect(() => {
//     previousCount.current = count;
//   }, [count]);

//   return (
//     <>
//       <h2>Current : {count}</h2>

//       <h2>Previous : {previousCount.current}</h2>

//       <button onClick={() => setCount(count + 1)}>Increase</button>
//     </>
//   );
// };

// export default UseRefOne;
