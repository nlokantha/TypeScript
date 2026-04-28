
function add(a:number,b:number):number {
    return a+b
}

function greet(name:string):string {
    return `Hello, ${name}!`
}

const num1 = [1,2,3]
const doubled = num1.map(n=>n*2) // n is inferred as number

const time2 = n=>n*2 // in the public API, we should always prefer to give annotations
const time3 = (n:number):number=>n*3 // now we have a clear annotation for the parameter and return type

type Point = {
    x: number,
    y: number
}

function distance(p:Point):number{
    return Math.hypot(p.x, p.y)
}

console.log(distance({x:3, y:4})) // 5