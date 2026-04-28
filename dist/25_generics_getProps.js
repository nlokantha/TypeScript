"use strict";
function getUserN7(user, key) {
    return user[key];
}
const uN7 = {
    id: "1",
    name: "Alice",
    email: "alice@example.com"
};
console.log(getUserN7(uN7, "name"));
console.log(getUserN7(uN7, "email"));
function setUserPropN7(user, key, value) {
    user[key] = value;
}
setUserPropN7(uN7, "name", "Bob");
console.log(uN7.name);
