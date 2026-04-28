"use strict";
// partial<T> -> make all the top level fields optional
const patch10 = {
    name: "Bob"
};
const patch11 = {
    address: {
        city: "Colombo",
        line1: "123 Street"
    }
};
const userAllRequired10 = {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    address: {
        city: "Colombo",
        line1: "123 Street"
    }
};
const userReadOnly10 = {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    address: {
        city: "Colombo",
        line1: "123 Street"
    }
};
const publicUser10 = {
    id: "1",
    name: "Alice"
};
const userWithoutEmail10 = {
    id: "1",
    name: "Alice",
    address: {
        city: "Colombo",
        line1: "123 Street"
    }
};
const userRecord10 = {
    "user1": {
        id: "1",
        name: "Alice",
        email: "alice@example.com",
        address: {
            city: "Colombo",
            line1: "123 Street"
        }
    },
    "user2": {
        id: "2",
        name: "Bob",
        email: "bob@example.com",
        address: {
            city: "Colombo",
            line1: "456 Street"
        }
    }
};
