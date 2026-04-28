 

 function sumAllNumbers(...nums:number[]):number{
    return nums.reduce((acc,n)=>acc+n,0)
 }

 console.log(sumAllNumbers(1,2,3,4,5))


 function makeRange(...args:[start:number,end:number,step?:number]):number[]{
    const [start,end,step=1] = args
    const out:number[] = []

    for(let n=start;n<= end;n+=step){
        out.push(n)
    }
    return out
}


console.log(makeRange(1,5,3))

function draw(x:number,y:number){
    console.log(x,y)
}

const points = [10,20]

// draw(...points) // A spread argument must either have a tuple type or be passed to a rest parameter.
// this is not a tuple ex. [number,number]

const pointsFixed = [10,20] as const // this is a tuple ex. readonly [10,20]

draw(...pointsFixed) // now it works because pointsFixed is a tuple type
