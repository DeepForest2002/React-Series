import React from "react";

const Button = React.memo(({ onAddClick }) => {
  console.log("Add button rendered");
  return (
    <>
      <button onClick={onAddClick}>Add Items</button>
    </>
  );
});

export default Button;
