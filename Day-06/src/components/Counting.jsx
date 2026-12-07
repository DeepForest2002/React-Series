import { useState } from "react";

function Counting({ name }) {
  const [count, setCount] = useState(0);
  function incrementCount() {
    setCount(count + 1);
  }
  return (
    <>
      <div>
        <h1>{name}</h1>
        <h2>Count: {count}</h2>
        <button onClick={incrementCount}>Increment Count</button>
      </div>
    </>
  );
}
export default Counting;
