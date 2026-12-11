//create an element first
// const h1 = document.createElement("h1");
// h1.innerText = "Hello World";
// h1.style.fontSize = "30px";
// h1.style.backgroundColor = "orange";
// h1.style.color = "white";
// h1.className = "header1";
// h1.id = "child1";
// document.getElementById("root").appendChild(h1);

//if i want to create another element i have to write/create element like this again which makes our code more redundent and hard to debug

//to avoid writing code again and again create a function

/*const React = {
  createElement: function ({ tag, attributes, content }) {
    const element = document.createElement(tag);
    element.innerText = content;
    for (const key in attributes) {
      element[key] = attributes[key];
    }
    return element;
  },
};

// function createElement({ tag, attributes, content }) {
//   const element = document.createElement(tag);
//   element.innerText = content;
//   for (const key in attributes) {
//     element[key] = attributes[key];
//   }
//   return element;
// }

// to attach parent with child
const ReactDOM = {
  render: function (parent, child) {
    parent.appendChild(child);
  },
};*/
const element = React.createElement({
  tag: "h1",
  attributes: {
    id: "heading",
    className: "title",
  },
  content: "Hello World",
}); //so we understand ki react is a js object where we use a reusable function

const root = document.getElementById("root");
ReactDOM.render(element, root);

//React js is a library that defines how the ui should look like. It does not create dom elements on its own it just creates js objects that acts as a blueprint

//on the other hand = ReactDom is the one who is responsible for rendering elements (document.createElement)

//why react does not create elements
// Cause react is used by many platforms like react web, react-native, and react-pdf. Each of this platforms have their own rendering engine.

//React creates elements like this = {tag,attributes,contents,otherProps} the return element is vdom
