"use strict";
// email? means that the email property is optional, it may or may not be present in the User object
// its not same as email: string | undefined, because in that case the email property would be required but can be undefined, while in this case the email property is optional and may not be present at all
const user1 = {
    id: "123",
    name: "Lokantha",
    createdAt: new Date(),
};
const user2 = {
    id: "456",
    name: "John Doe",
    email: "a@a.com",
    createdAt: new Date(),
};
user1.createdAt = new Date(); // Error: Cannot assign to 'createdAt' because it is a read-only property.
const c1 = {
    "a": 1,
    "b": 2,
    "c": 3
};
const c2 = {
    likes: 100,
    dislikes: 10
};
