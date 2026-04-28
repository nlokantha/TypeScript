// tuples -> fixed length array with specific types for each element

const point: [number, number] = [10, 20] // a tuple of two numbers
const person: [string, number] = ["Alice", 30] // a tuple of a string and a number

// we can also use rest elements in tuples
const numbers: [number, ...number[]] = [1, 2, 3, 4, 5] // a tuple that starts with a number and can have any number of additional numbers

// we can also use optional elements in tuple s
const optionalTuple: [number, string?] = [42] // a tuple that has a required number and an optional string

// we can also use readonly tuples
const readonlyTuple: readonly [number, string] = [1, "hello"] // a readonly tuple that cannot be modified

// we can also use tuples with rest elements and optional elements
const complexTuple: [number, string?, ...boolean[]] = [1, "hello", true, false] // a tuple that has a required number, an optional string, and any number of boolean values

// we can also use tuples with rest elements and optional elements in a function
function logTuple(tuple: [number, string?, ...boolean[]]) {
    console.log(tuple[0]) // number
    if (tuple[1]) {
        console.log(tuple[1]) // string
    }
    for (let i = 2; i < tuple.length; i++) {
        console.log(tuple[i]) // boolean
    }
}

logTuple([1, "hello", true, false])
// logTuple([1, true, false]) // works because the string is optional