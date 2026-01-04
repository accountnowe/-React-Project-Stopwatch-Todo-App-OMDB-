import React, { useEffect } from "react"; 

const Two = () => {
  useEffect(() => {
    console.log("mount two");

    return () => {
      console.log("unmount two");
    };
  }, []);

  return (
    <div>two</div>
  );
};

export default Two;
