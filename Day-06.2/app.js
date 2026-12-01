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
