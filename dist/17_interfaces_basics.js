"use strict";
// interface -> a way to define the structure of an object
// it is a contract that an object must adhere to
const user333 = {
    id: "1",
    name: "Lokantha",
    createdAt: new Date()
};
const admin333 = {
    id: "2",
    name: "Lokantha Namal",
    createdAt: new Date(),
    permissions: ["read", "write", "delete"]
};
const manager333 = {
    id: "3",
    name: "Lokantha Manager",
    createdAt: new Date(),
    employeeId: "E123",
    department: "Sales"
};
