// operator
// Arithmetic

console.log(2+4);
console.log(2-2);
console.log(2*4);
console.log(6/2);
console.log(5%2);
// remainder return krta hai modulo operator

console.log(5**3);
// here ** represents the power i.e. 5 ki power 3.


// Assignment Operator

// let x=20;
// let y=10;
// x=x+y;
// console.log(x);
// 30

// comparison operators
let x=20;
let y=10;
console.log(x>y);

console.log(0/0);
// NaN
console.log(typeof NaN);
// number

console.log(Number(null));
console.log(Number(undefined));


console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(undefined));

// computer science challenge

let a=0.1;
let b=0.2;
let c=a+b;
console.log(c);

// 1. null is loosely equal to undefined only.
console.log(null == undefined);  
// true.
console.log(null === undefined);
// false

console.log(null == 0);
console.log(null == "");
console.log(null === "");

// in case of comparison operators 
// >,<,>=,<= null treated as number , undefined-> NaN

console.log(null>=0);
console.log(null<=0);
console.log(null>0);
console.log(null>=undefined);
console.log(null >="");
console.log("Rohit">"Mohit");


console.log(10>true);
console.log(NaN == NaN);
console.log(NaN === NaN);


// loops


// for loop

// let i=0;
// for(let i=0; i<=10; i++){
//     console.log(i);
// }

// while loop

// let i=10;
// while(i>1){
//     console.log(i);
//     i--;
// }

// do while loop
let i=0;

do{
    console.log(i);
    i++;
}
while(i<10);


// if else condition

let age=18;
if(age>=18){
    console.log("I am eleigible to vote");
}

else{
    console.log("I am not eleigible to vote");
}

// nested if else condition

// Logical Operators

// &&, ||

console.log( 2 && 5);
console.log(5 && 2 );
// Js reads from left to right and returns first falsy value if it is , if first value true, it returns second value.

// &&:- If first value is false , it will return tthe false value, if first value is true , it returns the second value.


// || or  logical opeartor 

console.log(true||true);
console.log(true||false);
console.log(false||false);
console.log(false||true);
// || In the case of logical OR operator 
// if first value is true, then overall value is true , don't check second value.
// if first value is false, then check second value second value is output

console.log(2||5);

console.log(4!=5);
console.log(5!=5);

// bitwise operators in js 















