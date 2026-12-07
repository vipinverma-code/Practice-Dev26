// there are two types of data types in js .
// Primitive and non-primitive data type.

// Primitive data type : number, bigint, boolean, string, null, undefined, symbol

// Non-Primitive data type: Object (Array, Object, Function), these  all are of same data type: i.e. said to be object


// Primitive 

// number

let a=9;
let b=5.8
console.log(a);
console.log(b);

// string

let c="Becoming developer soon! Avoid all the background noises, and immediate pleasure feelings";
console.log(c);



let str="Vipin @GoingSmallOfficial";
// str[0]="v";  strings are immutable , it's value cannot change  it takes new memory to allocate the data. 
// value are done with the pass by value

console.log(str);

// boolean

let login= true;
let b1= false;
console.log(login,b1);

// undefined
let d;
console.log(d);

// bigint

let num = 23353467979787n;
console.log(num);

// null


let weather=null;
console.log(weather);

// symbol
// It is used to create the unique value.

const id1=Symbol("id");
const id2=Symbol("id")
console.log(id2 == id1);
console.log(id1,id2);


// Non Primitive data type

// array, object, function

// array

let arr= [10,20,11,"Rohit",true];
arr[0] = 15;
console.log(arr);

// object

let user={
    name:"Vipin Verma",
    college:"BBDNIIT",
    age:22,
}

console.log(user);

// function  
let s = function greet(){
    console.log("Good to see you!")
}
s();
console.log(typeof s);

// Non primitive data types are mutable , they takes value by pass by reference .

let array=[15,35,45,60,90];
array[0]=20;
console.log(array);

// object

let object1={
    name:"Vipin Verma",
    profession:"Software Developer and Digital Expert",
}

object1.name="Vipin Bro";
console.log(object1);




let obj={
    name:"Mohan",
    age:20
}

let obj2 = obj;
obj2.name="Rohan";
console.log(obj);

// here data is pass by reference , ynha obj1,obj2 same memory allocation ko refer kr rhein honge.






