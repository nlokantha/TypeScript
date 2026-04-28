// interface -> a way to define the structure of an object
// it is a contract that an object must adhere to

interface User333 {
    id: string,
    name: string,
    email?: string, // optional property
    readonly createdAt: Date // readonly property
}

const user333 : User333 = {
    id: "1",
    name: "Lokantha",
    createdAt: new Date()
}

//inheritance

interface Admin333 extends User333 {
    permissions: string[]
}

const admin333 : Admin333={
     id: "2",
    name: "Lokantha Namal",
    createdAt: new Date(),
    permissions: ["read","write","delete"]
}

// you can create multiple interfaces and extend them

interface Employee333 {
    employeeId: string
}

interface Manager333 extends User333, Employee333 {
    department: string
}

const manager333 : Manager333 = {
    id: "3",
    name: "Lokantha Manager",
    createdAt: new Date(),
    employeeId: "E123",
    department: "Sales"
}