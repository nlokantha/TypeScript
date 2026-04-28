

// partial<T> -> make all the top level fields optional


type AddressN8 = {
    line1:string,
    city:string
}

type User10 = {
    id:string,
    name:string,
    email?:string,
    address:AddressN8
}

type UserPatch10 = Partial<User10>


const patch10 :UserPatch10 = {
    name:"Bob"
}

const patch11: UserPatch10 = {
    address:{
        city:"Colombo",
        line1:"123 Street"
    }
}

// required<T> -> make all the top level fields required

type UserAllRequired10 = Required<User10>

const userAllRequired10:UserAllRequired10 = {
    id:"1",
    name:"Alice",
    email:"alice@example.com",
    address:{
        city:"Colombo",
        line1:"123 Street"
    }
}


// readonly<T> -> make all the top level fields readonly

type UserReadOnly10 = Readonly<User10>

const userReadOnly10:UserReadOnly10 = {
    id:"1",
    name:"Alice",
    email:"alice@example.com",
    address:{
        city:"Colombo",
        line1:"123 Street"
    }
}


//Pick<T,K> -> pick only certain keys from T

type PublicUser10 = Pick<User10,"id"|"name">

const publicUser10:PublicUser10 = {
    id:"1",
    name:"Alice"
}


// Omit<T,K> -> omit certain keys from T

type UserWithoutEmail10 = Omit<User10,"email">

const userWithoutEmail10:UserWithoutEmail10 = {
    id:"1",
    name:"Alice",
    address:{
        city:"Colombo",
        line1:"123 Street"
    }
}


// Record<K,T> -> create an object type with keys of type K and values of type T

type UserRecord10 = Record<string,User10>

const userRecord10:UserRecord10 = {
    "user1":{
        id:"1",
        name:"Alice",
        email:"alice@example.com",
        address:{
            city:"Colombo",
            line1:"123 Street"
        }
    },
    "user2":{
        id:"2",
        name:"Bob",
        email:"bob@example.com",
        address:{
            city:"Colombo",
            line1:"456 Street"
        }
    }
}