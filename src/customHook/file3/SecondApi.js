import React from "react";
import useFetch from "./useFetch";

const URL = "https://jsonplaceholder.typicode.com/posts";

const SecondApi = () => {
  const [postsData, loading, error] = useFetch(URL);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <h2 style={{ color: "red" }}>Something went to wrong</h2>;
  }
  return (
    <>
      <h1>POSTS</h1>
      {postsData.map((eachData) => {
        return (
          <ul key={eachData.id}>
            <li>{eachData.title}</li>
          </ul>
        );
      })}
    </>
  );
};

export default SecondApi;
