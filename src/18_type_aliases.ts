

// object shapes -> similar to interfaces but can be used for more than just objects
// union types (A|B) -> a type that can be one of several types
// intersection types (A&B) -> a type that combines multiple types into one

type Person1 = {
    id:string,
    address:string,
    salary:number
}

const person1:Person1 = {
    id: "1",
    address: "123 Main St",
    salary: 50000
}

// union type example

type status = "new" | "pending" | "paid"

function nextActionCheck(s:status):string{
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

type ToMerge1 = {price:number}

type ToMerge2 = {quantity:number}

type Merged = ToMerge1 & ToMerge2

const merged:Merged = {
    price: 10,
    quantity: 5
}