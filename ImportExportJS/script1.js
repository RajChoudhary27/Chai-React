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