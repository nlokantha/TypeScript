"use strict";
function describeTypeof(x) {
    if (typeof x === "string") {
        return `It's a string of length ${x.length}`;
    }
    else if (typeof x === "number") {
        return `It's a number with value ${x}`;
    }
    else if (typeof x === "boolean") {
        return `It's a boolean with value ${x}`;
    }
    else if (typeof x === "object") {
        if (x === null) {
            return "It's null";
        }
        else if (Array.isArray(x)) {
            return `It's an array of length ${x.length}`;
        }
        else {
            return `It's an object with keys: ${Object.keys(x).join(", ")}`;
        }
    }
    else if (typeof x === "function") {
        return "It's a function";
    }
    else if (typeof x === "undefined") {
        return "It's undefined";
    }
    else {
        return "Unknown type";
    }
}
console.log(describeTypeof("Hi"), describeTypeof(42), describeTypeof(true), describeTypeof({ name: "Alice" }), describeTypeof([1, 2, 3]), describeTypeof(() => { }), describeTypeof(null), describeTypeof(undefined));
