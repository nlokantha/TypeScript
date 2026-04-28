

let subTitle : string | undefined = "Lokantha"

subTitle = undefined

// void -> no return value
function logMessage(message: string): void {
    console.log(message)
}

// never -> function that never returns or always throws an error
function throwError(message: string): never {
    throw new Error(message)
}

// example of a function that never returns
function infiniteLoop(): never {
    while (true) {
        // do something
    }
}

// DO Not use any type, it defeats the purpose of using TypeScript
let anything: any = "This can be anything"
anything = 42
anything = true