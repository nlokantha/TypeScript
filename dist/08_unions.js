"use strict";
// value -> this or that
function printId(id) {
    //  console.log(id.toUppercase()) // error: Property 'toUpperCase' does not exist on type 'string | number'.
    if (typeof id === "string") {
        id.toUpperCase();
    }
    else {
        id.toFixed(2);
    }
}
function describeUser(user) {
    if (user.role === "Admin") {
        console.log(`Admin with permissions: ${user.permissions.join(", ")}`);
    }
    else {
        console.log(`Customer with loyalty points: ${user.loyaltyPoints}`);
    }
}
function describeUserWithInOperator(user) {
    if ("permissions" in user) {
        console.log(`Admin with permissions: ${user.permissions.join(", ")}`);
    }
    else {
        console.log(`Customer with loyalty points: ${user.loyaltyPoints}`);
    }
}
// array of unions and union of arrays
const arrOfUnion = [1, "two", 3, "four"];
const unionOfArr = [1, 2, 3]; // this is number[]
// const unionOfArr:string[] | number[] = ["one", "two"] // this is string[]
unionOfArr.push(4); // works because it's number[]
// unionOfArr.push("five") // error: Argument of type '"five"' is not assignable to parameter of type 'number'.
