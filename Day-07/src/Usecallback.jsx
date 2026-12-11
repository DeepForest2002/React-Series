import { useCallback, useState } from "react";
import Button from "./Components/Button";
export default function Usecallback() {
  const [items, setItems] = useState(["apple", "banana"]);
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    setItems(["mango", ...items]);
  }, []);
  console.log("main function");
  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <Button onAddClick={handleClick} />
      <ul>
        {items.map((item) => (
          <li key={Math.random() * 10 + 1}>{item}</li>
        ))}
      </ul>
    </>
  );
}
