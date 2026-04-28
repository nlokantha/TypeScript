

type UserN7  = {
    id:string,
    name:string,
    email?:string
}

function getUserN7<T,K extends keyof T>(user:T,key:K):T[K] {
    return user[key]
}

const uN7:UserN7 = {
    id:"1",
    name:"Alice",
    email:"alice@example.com"
}

console.log(getUserN7(uN7,"name"))
console.log(getUserN7(uN7,"email"))


function setUserPropN7<T,K extends keyof T>(user:T,key:K,value:T[K]):void {
    user[key] = value
}

setUserPropN7(uN7,"name","Bob")
console.log(uN7.name)
