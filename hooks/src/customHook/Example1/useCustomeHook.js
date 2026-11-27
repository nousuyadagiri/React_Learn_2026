import { useEffect } from "react";

const useCustomeHook = (count) => {
  useEffect(() => {
    document.title = `count - ${count}`;
  }, [count]);
};

export default useCustomeHook;
