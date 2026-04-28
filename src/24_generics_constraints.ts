

// <T> -> constants T so that only certain shapas are allowed
// <T extends X> -> constants T to be a subtype of X

// key contraints -> <K extends keyof T> -> K must be a key of T


function lenN4 <T extends {length:number}>(arg:T):number {
    return arg.length
}

console.log(lenN4("Hellow"))


type UserN6 = {id:string;name:string; age?:number}

function userN6Extract<T,K extends keyof T>(arr:T[],key:K):Array<T[K]> {
    return arr.map(item => item[key])
}


const usersN6:UserN6[] = [
    {id:"1",name:"Alice",age:30},
    {id:"2",name:"Bob"},
    {id:"3",name:"Charlie",age:25}
]

console.log(userN6Extract(usersN6,"name"))
console.log(userN6Extract(usersN6,"age"))
