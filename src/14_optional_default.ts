
function greetPersonOptional(name?:string):string{
    const upperRes = name? name.toUpperCase() : "Guest"

    return `Hello ${upperRes}`

}
console.log(greetPersonOptional("Lokantha"))
console.log(greetPersonOptional())


function greetPersonDefault(name:string = "Guest"):string{
    const upperRes = name.toUpperCase()
    return `Hello ${upperRes}`
}

console.log(greetPersonDefault("Lokantha"))
console.log(greetPersonDefault())

function connect(host:string,port?:number,secure?:boolean):string{
    const p = port?? 80
    const s = secure?? false
    return `Connecting to ${host} on port ${p} with secure=${s}`
}

console.log(connect("localhost"))
console.log(connect("localhost", 8080))
console.log(connect("localhost", 8080, true))