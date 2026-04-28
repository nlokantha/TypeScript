
// Promise<T>
// nested Promise<Promise<T>>
// Thenables -> .then


// Awaited<T> 

type Promise1 = Awaited<Promise<number>> // number
type Promise2 = Awaited<Promise<Promise<string>>> // string
type Promise3 = Awaited<number> // number

 