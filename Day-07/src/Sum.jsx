import React from "react";

const Sum = React.memo(({ num }) => {
  function calculateSum() {
    let sum = 0;
    for (let i = 0; i <= num; i++) {
      sum = sum + i;
    }
    console.log("sum func called");
    return sum;
  }
  const res = calculateSum();
  return (
    <>
      <p>Current sum is: {res}</p>
    </>
  );
});

export default Sum;
