

// interface -> object shapes, can be extended, can be implemented by classes
// type -> more flexible, can represent unions, intersections, and more complex types

// interfaces are generally preferred for defining object shapes and contracts
// types are preferred for more complex type definitions and when you need features like unions or intersections

// interfaces can be merged, types cannot
// interfaces can be implemented by classes, types cannot

// in general, use interfaces for defining the shape of objects and use types for everything else 


interface Box1{
    width:number
}

interface Box1{
    height:number
}

const box1:Box1 = {
    width: 10,
    height: 20
}

// this works because interfaces can be merged

type Box2 = {
    width:number
}

// type Box2 = {
//     height:number
// }

// this does not work because types cannot be merged, it will throw an error "Duplicate identifier 'Box2'"