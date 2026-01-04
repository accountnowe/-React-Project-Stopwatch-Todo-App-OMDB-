import React from 'react'  // only import React

const CounterText = (props) =>{ 
  console.log("props",props) 




  return (
  <>
  <p>Counter value: {props.counter}</p>
  </>)
}

export default CounterText
