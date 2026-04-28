

// understand what is "type paramter" <T>
// how typescript infers <T> from your arguments anutomatically


// is a function -> the types are "blanks" -> you fill in later
// <T> is a placeholder
// Ts will try to understand what T should be based on the arguments you pass in


function id<T>(x:T):T{
    return x
}

// infers T
// id(5) -> T is a number
// id("string") -> T is string


// when you call the function, you can specify the type explicitly
const a = id<string>("hello")

// or you can let TypeScript infer the type for you
const b = id(123) // TypeScript infers that T is number

// you can also use the function with different types
const c = id(true) // TypeScript infers that T is boolean

// generics allow us to write flexible and reusable code that can work with any type
// without sacrificing type safety. We can create functions, classes, and interfaces that can operate on a variety of types while still providing type checking and autocompletion benefits.
