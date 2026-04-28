

// ReturnType<F>
// Parameters<F>
// ConstructorParameters<F>
// InstanceType<F>


function extractUserInfo(id:string,isExtraInfo = false){
    return {
        id,
        name:"Lokantha",
        log: isExtraInfo ? "details" : (undefined as string | undefined ) 
    }
}


type GetUserReturnInfo = ReturnType<typeof extractUserInfo>

type GetUserParamsInfo = Parameters<typeof extractUserInfo>

const argsInfo : GetUserParamsInfo = ["123", true]
const resultInfo : GetUserReturnInfo = extractUserInfo(...argsInfo)

console.log(resultInfo) 


class PersonN1{
    constructor(public name:string,public age:number){}

    geet(){
        return `Hello,I am ${this.name}`
    }
}

type PersonInstanceN1 = InstanceType<typeof PersonN1>
type PersonConstructorParamsN1 = ConstructorParameters<typeof PersonN1>


const resultInfo1 : PersonConstructorParamsN1 = ["Lokantha", 30]
const personInstance : PersonInstanceN1 = new PersonN1(...resultInfo1)

console.log(personInstance.geet())