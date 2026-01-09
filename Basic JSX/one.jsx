//JSX means JavaScript XML  (Javascript + HTML)
const element = <h1>Hello, world!</h1>;

//JSX allows us to write HTML elements in JavaScript and place them in the DOM without any createElement() and/or appendChild() methods.

//JSX makes it easier to write and add HTML in React.

//function call
function hello()
{
    return <h2>Hello from function!</h2>;
}

hello();  //This will return the h2 element
//or we can use it like this
<hello />  //This will also return the h2 element

