import React, { useState } from 'react';

const Plus = () => {
  const [an, setAn] = useState(0);  

  const increment = () => {
    setAn(an + 1);
  };

  const decrement = () => {
    setAn(an - 1);
  };

  return (
    <>
      <h1>Counter value is {an}</h1>

     
      {an > 20 && <h2> Number is greater than 20</h2>}

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </>
  );
};

export default Plus;
