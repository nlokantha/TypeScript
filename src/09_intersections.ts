// value must be everything that is in both types

type Inter1 = {id:string}
type Inter2 = {name:string}

type Inter3 = Inter1 & Inter2 // this type must have both id and name properties

const inter: Inter3 = {
    id: "123",
    name: "Lokantha"
}

type Inter4 = Inter1 & {age:number} // this type must have both id and age properties

const inter4: Inter4 = {
    id: "123",
    age: 30
}

type Inter5 = Inter1 & Inter2 & {age:number} // this type must have all three properties id, name and age

const inter5: Inter5 = {
    id: "123",
    name: "Lokantha",
    age: 30
}

// you cant have a type that is an intersection of two types that have conflicting properties

type Inter6 = {id:string} & {id:number} // this type is never because it can never have both a string and a number id

// you can use intersection types to create new types from existing types

type User1 = {
    id: string,
    name: string
}

type Admin1 = {
    id: string,
    role: string
}

type UserAdmin = User1 & Admin1 // this type must have all properties of both User1 and Admin1

const userAdmin: UserAdmin = {
    id: "123",
    name: "Lokantha",
    role: "admin"
}