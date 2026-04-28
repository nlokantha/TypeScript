"use strict";
const roles = ["admin", "editor", "user"];
function setRole(r) {
    console.log(`Setting role to ${r}`);
}
setRole("admin");
// setRole("manager") // error: Argument of type '"manager"' is not assignable to parameter of type 'Role'.
