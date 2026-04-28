

type NumberDic = {
    [key:string]:number
}


const counters:NumberDic = {
    "counter1": 10,
    "counter2": 20
}


type Metrices = Record<string,number> //tight and safer

const metrices:Metrices = {
    "metric1": 100,
    "metric2": 200
}


type Metrices2 = Record<"likes" | "views", number> // this is more restrictive, it only allows the keys "likes" and "views"

const metrices2:Metrices2 = {
    "likes": 1000,
    "views": 5000
}


const priceMap = new Map<string,number>()

priceMap.set("apple", 1.5)
priceMap.set("banana", 0.75)

console.log(priceMap.get("apple")) // 1.5
console.log(priceMap.get("banana")) // 0.75 


type LooseMap = Record<string,number | undefined>

const lm : LooseMap = {
    "key1": 10,
    "key2": undefined
}