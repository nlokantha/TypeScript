"use strict";
let subTitle = "Lokantha";
subTitle = undefined;
// void -> no return value
function logMessage(message) {
    console.log(message);
}
// never -> function that never returns or always throws an error
function throwError(message) {
    throw new Error(message);
}
// example of a function that never returns
function infiniteLoop() {
    while (true) {
        // do something
    }
}
// DO Not use any type, it defeats the purpose of using TypeScript
let anything = "This can be anything";
anything = 42;
anything = true;
