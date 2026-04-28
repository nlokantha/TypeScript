let username : string = "Lokantha"
let age : number = 30
let isAdmin : boolean = true

const bigInt : bigint = 9007199254740991n

// you can not mix bigint and number types


const token : unique symbol = Symbol("authToken")

function yearsToDays(years: number): number {
    return years * 365
}