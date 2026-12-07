import Counting from "./components/Counting";
import { useState } from "react";
export default function Clock() {
  const [clocks, setClocks] = useState(["A", "B", "C"]);
  function handleClick() {
    setClocks(["D", ...clocks]);
  }
  return (
    <>
      <div style={{ padding: "20px", display: "flex", gap: "50px" }}>
        <button onClick={handleClick}>Increment Clock</button>
        {clocks.map((clock) => (
          <Counting key={clock} name={clock}></Counting>
        ))}
      </div>
    </>
  );
}
