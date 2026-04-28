

const roles = ["admin", "editor", "user"] as const;
// const roles: readonly ["admin", "editor", "user"]

// we can use conts for the locking the value and type of the variable

//derive a union from the array
type Role = typeof roles[number]

function setRole(r:Role){
    console.log(`Setting role to ${r}`)
}

setRole("admin")
// setRole("manager") // error: Argument of type '"manager"' is not assignable to parameter of type 'Role'.