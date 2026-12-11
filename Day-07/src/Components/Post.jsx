import React from "react";
const Post = React.memo(({ value }) => {
  console.log("Post func called");
  return (
    <>
      <h1>
        Name is {value.name} and age is {value.age}
      </h1>
    </>
  );
});
export default Post;
