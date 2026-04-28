"use strict";
// interface -> object shapes, can be extended, can be implemented by classes
// type -> more flexible, can represent unions, intersections, and more complex types
const box1 = {
    width: 10,
    height: 20
};
// type Box2 = {
//     height:number
// }
// this does not work because types cannot be merged, it will throw an error "Duplicate identifier 'Box2'"
