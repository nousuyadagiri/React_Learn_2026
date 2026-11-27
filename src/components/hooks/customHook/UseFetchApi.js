import { useEffect, useState } from "react";

// customHook : A Custom Hook is a JavaScript function that starts with the word use and allows you to reuse stateful logic across multiple React components.

//NOTE: Custom Hook should return data and functions, not JSX.

const useFetchApi = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [url]);

  return { data, loading, error };
};

export default useFetchApi;

// Interview Questions --->
// 1. What is a Custom Hook?

// A reusable function that contains React Hooks and allows you to share stateful logic across components.

// 2. Why do we use Custom Hooks?

// To avoid duplicating logic and improve code reusability.

// 3. Can a Custom Hook use useState and useEffect?

// ✅ Yes.

// 4. Can a Custom Hook return multiple values?

// ✅ Yes.

// return {
//   count,
//   increment,
//   decrement,
//  reset
// };
// 5. Can a Custom Hook render JSX?

// ❌ No. It should return values, objects, arrays, or functions—not UI.
