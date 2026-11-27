import React, { useEffect, useState } from "react";

const Example1 = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({ status: false, msg: "" });

  const fetchData = async () => {
    setLoading(true);
    setError({ status: false, msg: "" });
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const data = await response.json();
      setUserData(data);

      setError({ status: false, msg: "" });
      setLoading(false);
      if (response.status === 404) {
        throw new Error("data not found");
      }
    } catch (error) {
      console.log(error.message)
      setError({
        status: true,
        msg: error.message || "something went to wrong",
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div>
        <h2 style={{ textAlign: "center" }}>Loading....</h2>
      </div>
    );
  }
  if (error?.status) {
    return (
      <div>
        <h2 style={{ color: "red", textAlign: "center" }}>{error?.msg}</h2>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Example1 Fetching the Data</h1>

      <ul>
        {userData.map((eachData) => {
          const { id, name } = eachData;
          return <li key={id}>{name}</li>;
        })}
      </ul>
    </div>
  );
};

export default Example1;
