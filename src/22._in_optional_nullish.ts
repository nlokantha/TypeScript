

type InExample1 = {
    role:"Admin",
    permissions:string[]
}

type InExample2 = {
    role:"User",
    expiresAt:Date
}

type UserExample = InExample1 | InExample2

function describeUserExample(u: UserExample) {
    if("permissions" in u) {
        console.log(`Admin with permissions: ${u.permissions.join(", ")}`)
    } else {
        console.log(`User with access until: ${u.expiresAt}`)
    } 
}

console.log(describeUserExample({
    role:"Admin",
    permissions:["read", "write"]
}))


//avoid runtimes crashes

// ?? nullish coalescing operator
// || logical OR operator
// obj? optional chaining operator

type ProfileN3 = {
    name: string,
    age?: number, // optional property
    email?: string // optional property
}

const P1N3: ProfileN3 = {
    name: "Alice",
}
const P2N3: ProfileN3 = {
    name: "Bob",
    age: 30
}

// ?? -> uses the right hand default only when the left hand value is null or undefined
// || -> uses the right hand default when the left hand value is falsy (null, undefined, 0, "", false)

// Using nullish coalescing operator to provide default values
const age1 = P1N3.age ?? 18; // age1 will be 18 because P1N3.age is undefined
const age2 = P2N3.age ?? 18; // age2 will be 30 because P2N3.age is defined

console.log(`Age of ${P1N3.name}: ${age1}`); // Age of Alice: 18
console.log(`Age of ${P2N3.name}: ${age2}`); // Age of Bob: 30

// Using logical OR operator to provide default values (not recommended for falsy values)
const age3 = P1N3.age || 18; // age3 will be 18 because P1N3.age is undefined
const age4 = P2N3.age || 18; // age4 will be 30 because P2N3.age is defined

console.log(`Age of ${P1N3.name}: ${age3}`); // Age of Alice: 18
console.log(`Age of ${P2N3.name}: ${age4}`); // Age of Bob: 30

// Using optional chaining operator to safely access properties
const email1 = P1N3.email?.toLowerCase() ?? "No email provided"; // email1 will be "No email provided"
const email2 = P2N3.email?.toLowerCase() ?? "No email provided"; // email2 will be "No email provided"

console.log(`Email of ${P1N3.name}: ${email1}`); // Email of Alice: No email provided
console.log(`Email of ${P2N3.name}: ${email2}`); // Email of Bob: No email provided