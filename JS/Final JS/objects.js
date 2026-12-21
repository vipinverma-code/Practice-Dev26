// objects
// An object is a collection of key-value pairs.

// Objects are used to represent real world entities.

const user={
    name:"Vipin Verma",
    age: 22,
    emailId: "vipinverma4224@gmail.com",
    amount:3500
}

console.log(user);

console.log(user.name);

// CRUD Opeartion in Object.

// Create
user.aadhar=2578758;
console.log(user);

// Read
console.log(user.age);
// Update
user.name="Sachin";

// delete

delete user.amount;
console.log(user);
// Behind the scene keys string ki form me store hoti hai.
console.log(user["name"]);
const user2=user;
user2.age=27;
console.log(user);
// to return all the keys and values of Object.
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(typeof user);

// to return both keys and corresponding values.

console.log(Object.entries(user));

// loops over an object.

for(let keys in user){
    console.log(keys,user[keys]);
}


// destructuring of an object.

const {name,age} = user;

console.log(name,age);


