//Import 
import { greet } from './script1.js';

//Using the imported function
greet('World');

//importing multiple items
import { myVariable, myFunction, MyClass, anotherVariable, anotherFunction } from './script1.js';

console.log(myVariable); // 42
myFunction(); // Hello from myFunction!

const myInstance = new MyClass('Alice');
myInstance.greet(); // Hello, Alice!

console.log(anotherVariable); // Exported String
anotherFunction(); // Hello from anotherFunction!