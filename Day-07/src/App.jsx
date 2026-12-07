import { useMemo, useState } from "react";
import Sum from "./Sum";
function App() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(100000);

  const prime = useMemo(() => {
    let total = 0;
    if (number > 1) total++;
    for (let i = 3; i <= number; i++) {
      total++;
      for (let j = 2; j < i; j++) {
        if (i % j == 0) {
          total--;
          break;
        }
      }
    }
    return total;
  }, [number]);
  console.log("App function is called");

  return (
    <>
      <h1>Current Count Value is: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Incremet Count</button>
      <h1>Prime Number Count: {prime}</h1>
      {/* <Sum num={number} />
      <h1>The current number is: {number}</h1>
      <button onClick={() => setNumber(number + 100)}>Increment Number</button> */}
    </>
  );
}

export default App;
