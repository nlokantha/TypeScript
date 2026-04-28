type Direction = "left" | "right" | "up" | "down"

function move(d: Direction) {
    console.log(d)
}

const dir = "left" // TS keeps literal type "left"  
move(dir)

let dir2 = "left" // dir2 is inferred as string type, not "left", so it can be any string
move(dir2)

// solution

let dir3:Direction = "left" // dir3 is explicitly typed as Direction, so it can only be one of the specified literals
move(dir3)