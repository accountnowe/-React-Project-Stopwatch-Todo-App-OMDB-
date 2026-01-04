import React, { useEffect } from "react"; 

const One = () => {
  useEffect(() => {
    console.log("mount log");
  }, []);

  return (
    <div>One</div>
  );
};

export default One;
