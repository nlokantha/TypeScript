

const xx : readonly number[] = [1,2,3]
const yss : ReadonlyArray<number> = [1,2,3]
const zss = [1,2,3] as const // this is a tuple of readonly numbers

const x = [1,2,3]

x[0]=10 // works because x is a mutable array
// but 
// xx[0]=10 // error: Index signature in type 'readonly number[]' only permits reading

// xx.push(4) // error: Property 'push' does not exist on type 'readonly number[]'.


function sum(nums:readonly number[]):number{
    let s = 0;
    for(const n of nums) s += n;
    return s;
}

console.log(sum(x)) // console.log(sum(x)) // works because sum only reads from the array, it does not modify it

