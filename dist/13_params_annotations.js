"use strict";
function add(a, b) {
    return a + b;
}
function greet(name) {
    return `Hello, ${name}!`;
}
const num1 = [1, 2, 3];
const doubled = num1.map(n => n * 2); // n is inferred as number
const time2 = n => n * 2; // in the public API, we should always prefer to give annotations
const time3 = (n) => n * 3; // now we have a clear annotation for the parameter and return type
function distance(p) {
    return Math.hypot(p.x, p.y);
}
console.log(distance({ x: 3, y: 4 })); // 5
