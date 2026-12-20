const names=["Alice","Rohit","Bob","Mohit","Charlie"];
names.sort();

// for reverse
// names.reverse();
console.log(names);

const a = [101,90,80,32,91];
// a.sort((a,b)=> a-b);
a.sort((a,b)=> b-a);
// descending order.
// here sort method works on the basis of character.
console.log(a);

// flatening the array.

const arr = [10,30,50,[40,90,11],80];
console.log(arr[3]);
const newarr=arr.flat();
console.log(newarr);

// it returns a new array.


// Deleting Elements in Array