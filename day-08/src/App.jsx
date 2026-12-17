import { useState, useRef } from "react";
import "./App.css";

function App() {
  //creating a stopwatch
  const [time, setTime] = useState(0);
  let intervalidRef = useRef(null); //it is created only once even if the app re-renders
  function handleStart() {
    //edge case = if we click on start interval multiple times it creates interval multiple times.
    // to solve this
    if (intervalidRef.current != null) return;
    intervalidRef.current = setInterval(() => {
      console.log("HandleStart");
      setTime((time) => time + 1);
    }, 1000);
  }
  function handleStop() {
    // clearInterval(intervalid); this does not work cause intervalid is null b/w re renders that is why we need to use useRef to persist data b/w re-renders
    clearInterval(intervalidRef.current);
    intervalidRef.current = null;
  }

  function handleReset() {
    setTime(0);
    intervalidRef.current = null;
  }

  return (
    <>
      <h1>StopWatch:{time}</h1>
      <button onClick={handleStop}>Stop Time</button>
      <button onClick={handleStart}>Start Time</button>
      <button onClick={handleReset}>Reset Time</button>
    </>
  );
}

export default App;
