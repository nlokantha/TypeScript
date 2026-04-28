"use strict";
// object shapes -> similar to interfaces but can be used for more than just objects
// union types (A|B) -> a type that can be one of several types
// intersection types (A&B) -> a type that combines multiple types into one
const person1 = {
    id: "1",
    address: "123 Main St",
    salary: 50000
};
function nextActionCheck(s) {
    switch (s) {
        case "new":
            return "Create new order";
        case "pending":
            return "Review order";
        case "paid":
            return "Process payment";
        default:
            return "Invalid status";
    }
}
const merged = {
    price: 10,
    quantity: 5
};
