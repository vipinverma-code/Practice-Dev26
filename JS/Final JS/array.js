// In javascript arrays are also behave like object.

// Array;
// let marks = [100,50,70,80,90];
// console.log(marks);
// console.log(marks.length);
// In javascript , data can be heterogeneous.

// let arr = [100,30,"Rohit",true];
// console.log(arr);
// accesing elements of array

// console.log(arr[0]);
// console.log(typeof arr);

// arr[1] = 90;
// console.log(arr);

// push: Insert element at end.

// arr.push(100);
// console.log(arr);

// pop operation : delete element from end.

// arr.pop();
// console.log(arr);

// unshift: adding an element in the starting position.
// arr.unshift(15);
// console.log(arr);
// arr.shift();
// console.log(arr);

// shift:- removing element from the first position.
// arr.shift();
// console.log(arr);
// Looping in Array
// let newarr = [10,30,50,45,95,25];
// for(let i=0; i<=newarr.length; i++){
//     console.log(newarr[i]);
// }



// for of loop

// let arr=[10,30,50,90,11];
// for(let num of arr){
//     console.log(num);
// }



// let arr=[10,30,50,90,11];
// let arr2=arr;
// these are copy by reference
// arr2.push(30);
// console.log(arr);


// this is not possible.
// const a=10;
// a=20;
// ek baar value allocate ho gyi change,nhi hogi dobara.

// Object(non primitive): Copy by Reference.

// const arr1=[10,30,50,90,11];
// arr1[2] = 30;
// console.log(arr1);


const arr3 = [10,30,50,90,11];
console.log(arr3.slice(2,4));

// slice method returns a new array , it doesn't change the original array.



// splice method.

console.log(arr3.splice(1,3));
// it modifies the values in the original array.

// Spread Operator:- Used to merging the arrays
// concat method

const array1=[10,30,50,90,11];
const array2 = ["Rohit",11,true];

// const array3 = array1.concat(array2);
// console.log(array3);


// Spread Opeartor

const array3=[...array1,...array2];
console.log(array3);


// Conversion of Array to String

const names=["Alice","Bob","Charlie"];
console.log(names.toString());

// conversion of string to array.

// const data="I am becoming developer soon!";
// console.log(data.split(""));

// join opration is used to join the data.
// it returns a string.
console.log(names.join(" ,"));







