import { useEffect, useState } from "react";

const useFetch = (URL) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const makeApiCall = async () => {
    setLoading(true);
    setIsError(false);
    try {
      const response = await fetch(URL);
      const comingData = await response.json();
      setData(comingData);
      setLoading(false);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
    } catch (error) {
      setIsError(true);
      setLoading(false);
      console.log("There was a problem with the fetch operation:", error);
    }
  };

  useEffect(() => {
    makeApiCall(URL);
  }, []);

  return [data, loading, isError];
};

export default useFetch;
