// objects
// An object is a collection of key-value pairs.

// Objects are used to represent real world entities.

// const user={
//     name:"Vipin Verma",
//     age: 22,
//     emailId: "vipinverma4224@gmail.com",
//     amount:3500
// }

// console.log(user);

// console.log(user.name);

// CRUD Opeartion in Object.

// Create
// user.aadhar=2578758;
// console.log(user);

// Read
// console.log(user.age);
// Update
// user.name="Sachin";

// delete

// delete user.amount;
// console.log(user);
// Behind the scene keys string ki form me store hoti hai.
// console.log(user["name"]);
// const user2=user;
// user2.age=27;
// console.log(user);
// to return all the keys and values of Object.
// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(typeof user);

// to return both keys and corresponding values.

// console.log(Object.entries(user));

// loops over an object.

// for(let keys in user){
//     console.log(keys,user[keys]);
// }
// destructuring of an object.

// const {name,age} = user;

// console.log(name,age);

// for of loop ko object ke upar hmm direct nhi ga skte hai . iske liye hme array chaiye.


// const user1={
//     name:"Vipin Verma",
//     age: 22,
//     emailId: "vipinverma4224@gmail.com",
//     amount:3500
// }

// for (let keys of Object.keys(user1)){
//     console.log(keys);
// }


// for printing values only
// for(let values of Object.values(user1)){
//     console.log(values);
// }

// for printing keys,values both
// for(let [keys,values] of Object.entries(user1)){
//     console.log(keys,values);
// }




// now function inside Object


// const user1={
//     name:"Vipin Verma",
//     age: 22,
//     emailId: "vipinverma4224@gmail.com",
//     amount:3500,
//     greeting: function(){
//         console.log("I am becoming developer soon!");
//         return 20;
//     }
// }

// ynha per returned value ko pehle hm kisi variable ke andar store krenge then usko hm print kra skte .
// const data=user1.greeting();  
// console.log(data); 


// const user2 = {
//     name:'Rohit Sharma',
//     account:201,
// }

// user2.greeting=user1.greeting;

// nested object

// const user = {
//     name:"Vipin Verma",
//     age:20,
//     emailId: "vipin@gmail.com",
//     address:{
//         city:"lko",
//         state:"Uttarakhand",
//     }

// }

// console.log(user);
// console.log(user.address);



// shallow copy.

const user={
    name:"Vipin Verma",
    age:22,
    profession:"software and digital expert",
    address:{
        city:"lmp",
        post:"ambarsot",
    }
}

// shallow copy  by using spread operator

const user2={...user};
// independent copy create ho jati hai
// user2.name="Rohit"; 
// console.log(user);
// console.log(user2);

// independent copy nhi create hoti hai nested object ki.


user2.address.city="lko";
console.log(user2);
console.log(user);




// now learning about the deep copy 
// deep copy creates completely independent objects , including all the nested objects.


const profile={
    name:"anshika",
    followers:"2 million",
    platforms:{
        youtube:"3 million",
        insta:"10 million",
    }
}

const profile1=structuredClone(profile);
profile1.name="anushka";

// creates independent copy for both nested and unnested objects.

profile1.platforms.insta='15 million';

console.log(profile);
console.log(profile1);














