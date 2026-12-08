// Number
let a = 10;
console.log(a);

let b = 345.6821;
console.log(b.toPrecision());
console.log(b);

// toFixed() is a number method in js that formats a number to fixed number of decimal places.
// It return a string

let c= b.toFixed(1);
console.log(c);

// toPrecision significant digits count krta hai.

// Number ko string me convert krne ke liye.
// toString()

// another way to create number
// but ye number ka type object return krega.

// let n= new Number(4.25);
// console.log(n);

// let p= new Number(4.25);
// console.log(n==p);

// because here n and p both returns the object and object compare value by the reference.

let obj1={
    name:"Vipin Verma",
    profession:"Software developer and Digital expert",
}

// let obj2={
//      name:"Vipin Verma",
//     profession:"Software developer and Digital expert",

// }

let obj2=obj1;

console.log(obj1 == obj2);

// objects compare value by copy by reference.

console.log([]);
console.log(typeof ([]));

console.log(Boolean(null));
console.log(Boolean(0));
console.log(Boolean(10));

// Non Primitive : copy by reference
// Primitive: Copy by value

let m=10;
let q=m;
console.log(m==q);

// it gives true. it compare both on the basis of actual values.

// Math is builtin js object that helps us to perform mathematical opeartions and methods

console.log(Math.abs(-8));
// it gives actual value remove the sign

// console.log(Math.sqrt(4))
// console.log(Math.ceil(5.24));
// console.log(Math.trunc(5.3));
// // decimal value hota deta hai
// console.log(Math.ceil(5.2));

// console.log(Math.pow(2,2));
// console.log(Math.max(56,78,59));
// console.log(Math.random());

// random() is a method which generates value bewtween 0 and 1. here o is included , 1 is not included

// Satebajji ka ek  game chaiye proper bro jo ki 0-9 ke beech koi number generate kre baar - baar

// console.log(Math.floor(Math.random()*10));


// 1-10




