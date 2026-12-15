//how to create react element and render it
const element = React.createElement("h1", { id: "title" }, "Hello World");

const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(element);

//this is not a familier syntax

// how to do this with the help of html tags and js at the same time
const element1 = <h1>Hello World</h1>; //but js does not understand this, so we use jsx (javascript xml)
//we need something that understands this and can convert it into react.createlement, that is why we need babel this converts this jsx into = React.createElement("h1", { id: "title" }, "Hello World");

//Workflow JSX => React.createElement() => React element js object => ReactDom renders it

//why jsx and js are diff in a jsx element we have to write className instaed of class

//React Component= A function that returns jsx for example
function App() {
  return (
    <div>
      <h1>Hello World</h1>
    </div>
  );
}
// and we have to render this function
root.render(App());
