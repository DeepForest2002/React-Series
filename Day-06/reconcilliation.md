How react efficiently updates dom (document object model)
lets understand this with code ?

```
import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>This is app counter</p>
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </>
  );
}
```

What happens in this code? = when we incrementing or decrementing the count value only the h1 section updates
why? the only the h1 value is changing this is much more efficient

lets taka a look at a normal code / dom code

```
let count = 0;
function render() {
  document.getElementById("root").innerHTML = `
    <h1>Counter: ${count}</h1>
    <button onclick="increment()">Increment</button>
    <button onclick="decrement()">Decrement</button>
    `;
}

function increment() {
  count += 1;
  render();
}
function decrement() {
  count -= 1;
  render();
}

render();
```

== In this code when we are updating the value the whole root gets updated meaning new elements gets created
and old elements gets destroyed that is why it is a more expensive operation

### The question is how react efficiently manages dom?

=== at the very first place we have something called real dom. React contains a lightweight copy of this dom called virtual dom. React always maintains two copies of virtual dom.
When an element changes in react it creates a new dom and differentiate the changes with one of the dom
after that it tells the original virtual dom to make changes and the original virtual dom tells real dom to update the changes.
Then the old vdom gets deleted, the original vdom and real dom gets updated
