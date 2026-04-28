"use strict";
//T can be any type, it is a placeholder for the type of the elements in the array
const a11 = [1, 2, 3, 4, 5]; // T[]
const a22 = [1, 2, 3, 4, 5]; // Array<T>
const scors = [10, 20, 30, 40, 50];
scors.push(60); // push is a method that adds an element to the end of the array
scors.pop(); // pop is a method that removes the last element of the array and returns it
scors.shift(); // shift is a method that removes the first element of the array and returns it
scors.unshift(5); // unshift is a method that adds an element to the beginning of the array
const firstScore = scors[0]; // access the first element of the array
const lastScore = scors[scors.length - 1]; // access the last element of the array
// array methods
const scors2 = scors.map(score => score * 2); // map is a method that creates a new array with the results of calling a provided function on every element in the calling array
const scors3 = scors.filter(score => score > 20); // filter is a method that creates a new array with all elements that pass the test implemented by the provided function
const scors4 = scors.reduce((acc, score) => acc + score, 0); // reduce is a method that executes a reducer function on each element of the array, resulting in a single output value
scors.forEach(score => console.log(score)); // forEach is a method that executes a provided function once for each array element
scors.sort((a, b) => a - b); // sort is a method that sorts the elements of an array in place and returns the sorted array
scors.reverse(); // reverse is a method that reverses an array in place. The first array element becomes the last, and the last array element becomes the first.
scors.includes(30); // includes is a method that determines whether an array includes a certain value among its entries, returning true or false as appropriate
scors.indexOf(30); // indexOf is a method that returns the first index at which a given element can be found in the array, or -1 if it is not present
scors.lastIndexOf(30); // lastIndexOf is a method that returns the last index at which a given element can be found in the array, or -1 if it is not present
scors.join(","); // join is a method that creates and returns a new string by concatenating all of the elements in an array, separated by commas or a specified separator string
scors.slice(1, 3); // slice is a method that returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included) where start and end represent the index of items in that array. The original array will not be modified.
scors.splice(1, 2); // splice is a method that changes the contents of an array by removing or replacing existing elements and/or adding new elements in place. It returns an array containing the deleted elements. If only one element is removed, an array of one element is returned. If no elements are removed, an empty array is returned.
const mix = [1, "two", true, { name: "Lokantha" }, [1, 2, 3]]; // an array that can contain elements of different types
