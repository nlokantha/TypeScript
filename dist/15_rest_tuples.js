"use strict";
function sumAllNumbers(...nums) {
    return nums.reduce((acc, n) => acc + n, 0);
}
console.log(sumAllNumbers(1, 2, 3, 4, 5));
function makeRange(...args) {
    const [start, end, step = 1] = args;
    const out = [];
    for (let n = start; n <= end; n += step) {
        out.push(n);
    }
    return out;
}
console.log(makeRange(1, 5, 3));
function draw(x, y) {
    console.log(x, y);
}
const points = [10, 20];
// draw(...points) // A spread argument must either have a tuple type or be passed to a rest parameter.
// this is not a tuple ex. [number,number]
const pointsFixed = [10, 20]; // this is a tuple ex. readonly [10,20]
draw(...pointsFixed); // now it works because pointsFixed is a tuple type
