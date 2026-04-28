type User = {
    id:string,  // required property
    name:string, // required property
    email?:string, // optional property
    readonly createdAt: Date // readonly property can not be reassigned after initialization 
}

// email? means that the email property is optional, it may or may not be present in the User object
// its not same as email: string | undefined, because in that case the email property would be required but can be undefined, while in this case the email property is optional and may not be present at all

const user1 : User = {
    id: "123",
    name: "Lokantha",
    createdAt: new Date(),
}

const user2 : User = {
    id: "456",
    name: "John Doe",
    email: "a@a.com",
    createdAt: new Date(),
}

user1.createdAt = new Date() // Error: Cannot assign to 'createdAt' because it is a read-only property.


type Count = {[key: string]: number }

const c1 :Count = {
    "a": 1,
    "b": 2,
    "c": 3
}

type Count1 = Record<"likes" | "dislikes", number>

const c2 : Count1 = {
    likes: 100,
    dislikes: 10
}