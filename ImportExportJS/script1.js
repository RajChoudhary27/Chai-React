//In Js import export is done using ES6 module system

//Exporting a variable
export const myVariable = 42;

//Exporting a function
export function myFunction() {
    console.log("Hello from myFunction!");
}

//Exporting a class
export class MyClass {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log(`Hello, ${this.name}!`);
    }
}

//You can also export multiple items at once
const anotherVariable = "Exported String";
function anotherFunction() {
    console.log("Hello from anotherFunction!");
}

export { anotherVariable, anotherFunction };

/*
Their are two types of exports in JavaScript: named exports and default exports. In the above code, we are using named exports. You can have multiple named exports in a single file, and when importing them, you need to use the same names.

In contrast, default exports allow you to export a single value or function as the default export of a module. You can import it without using curly braces and can give it any name you want.

Example of default export:

//Exporting a default function
export default function defaultFunction() {
    console.log("Hello from the default function!");
}

And importing it:

//Importing the default function
import defaultFunction from './script1.js';

defaultFunction(); // Hello from the default function!

You can also have both named and default exports in the same file, but it's generally recommended to keep them separate for clarity.    
*/