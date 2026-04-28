

// inference example
const doubleFunc = (n:number) => n * 2

//explict return for exported/public functions
export function toTitle(s:string):string{
    return `Hello ${s}`
}


function booleanToNumber(b:boolean):number{
    if(b) return 1
    return 0
}

async function loadCountInfered() {
    return 42
}

loadCountInfered().then(count => console.log(count))