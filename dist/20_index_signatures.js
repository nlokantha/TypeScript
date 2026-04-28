"use strict";
const counters = {
    "counter1": 10,
    "counter2": 20
};
const metrices = {
    "metric1": 100,
    "metric2": 200
};
const metrices2 = {
    "likes": 1000,
    "views": 5000
};
const priceMap = new Map();
priceMap.set("apple", 1.5);
priceMap.set("banana", 0.75);
console.log(priceMap.get("apple")); // 1.5
console.log(priceMap.get("banana")); // 0.75 
const lm = {
    "key1": 10,
    "key2": undefined
};
