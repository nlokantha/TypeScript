// value -> this or that

function printId(id:string | number){
  //  console.log(id.toUppercase()) // error: Property 'toUpperCase' does not exist on type 'string | number'.

    if(typeof id === "string"){
        id.toUpperCase()
    }else{
        id.toFixed(2)
    }
}
// object unions

type Admin = {
    role:"Admin",
    permissions:string[]
}

type Customer = {
    role:"Customer",
    loyaltyPoints:number
}

function describeUser(user:Admin | Customer){
    if(user.role === "Admin"){
        console.log(`Admin with permissions: ${user.permissions.join(", ")}`)
    }else{
        console.log(`Customer with loyalty points: ${user.loyaltyPoints}`)
    }
}

function describeUserWithInOperator(user:Admin | Customer){
    if("permissions" in user){
        console.log(`Admin with permissions: ${user.permissions.join(", ")}`)
    }else{
        console.log(`Customer with loyalty points: ${user.loyaltyPoints}`)
    }
}

// array of unions and union of arrays
const arrOfUnion:(string | number)[] = [1, "two", 3, "four"]

const unionOfArr:string[] | number[] = [1, 2, 3] // this is number[]
// const unionOfArr:string[] | number[] = ["one", "two"] // this is string[]

unionOfArr.push(4) // works because it's number[]
// unionOfArr.push("five") // error: Argument of type '"five"' is not assignable to parameter of type 'number'.
