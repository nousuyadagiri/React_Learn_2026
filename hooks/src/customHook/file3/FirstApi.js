import React from "react";
import useFetch from "./useFetch";

const URL = "https://jsonplaceholder.typicode.com/users";

const FirstApi = () => {
  const [usersData, loading, isError] = useFetch(URL);
  if (loading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <h2 style={{ color: "red" }}>Something went to wrong form API 1</h2>;
  }

  return (
    <>
      <h1>USERS</h1>
      {usersData.map((eachData) => {
        return (
          <ul key={eachData.id}>
            <li>{eachData.name}</li>
          </ul>
        );
      })}
    </>
  );
};

export default FirstApi;
