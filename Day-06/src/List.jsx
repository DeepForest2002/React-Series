import { useState } from "react";
import Food from "./Food";

export default function List() {
  const [foodItems, setFoodItems] = useState(["orange", "apple", "banana"]);
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    if (!inputValue.trim()) return; // Prevents adding empty items
    setFoodItems([inputValue, ...foodItems]);
    setInputValue(""); // Clears the input field
  }

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleAdd}>Add Food</button>
      <Food foodItems={foodItems} />
    </>
  );
}
