// Starter examples (function output expectations are provided in README)

// Start coding here...

const makeMultiplier = factor => number => factor * number;
const double = makeMultiplier(2);
console.log(double(5)); 

const triple = makeMultiplier(3);
console.log(triple(4));

const makeGreeter = greeting => name => `${greeting}, ${name}!`;
const sayHi = makeGreeter("Hi");
console.log(sayHi("Mia")); 

const sayHello = makeGreeter("Hello");
console.log(sayHello("Marriane"));
