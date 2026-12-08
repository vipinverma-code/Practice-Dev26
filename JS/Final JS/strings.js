// String
// modern all ways to create the strings

// Creation of strings can be done in three ways:-
// Single Quote, Double Quote, Backticks

// the modern way of creation of strings is creteion done through backticks , because it don't give error when youare writing the content in the next line.
// you can use any variable value esily in the ${}.

const str1="Vipin ";
const str2='Verma';
const before = ` before 15 January 2027`;
const str3= `I am becoming developer soon! on ${before}  just belive in the process.`;
const str4=`Serial Entrepreneur`;
console.log(str3);
// finding the length of string
console.log(str3.length);
console.log(str4.length);
// accessing the string by the index. from 0. 
// string length counting starts from 1

// Strings are immutable , we can only access the value by index , not change any indexes value.

// str4[0]="s"
console.log(str4);

// Now converting the case of letters.
// 

console.log(str3.toLowerCase());
// It returns a new string , don't do the change in the original string.

// for finding the index of substring.

console.log(str4.indexOf('ial'));
console.log(str4.includes('Entrepreneur'));

// slice ka use krte hai hm string ke particular part ko nikalne ke liye.

console.log(str4.slice(7,19));

// strings are immutable , so when we perform any operation on strings , so it returns a new string .

const string=`Hello Coder Army`;

console.log(string.slice(-5));
console.log(string.slice(-5,-2));

// substring
// Isme negative index ko mark down nhi kr skte.

const a="Vipin";
const b="Verma";
const c=a+" "+b;
console.log(c);
// operations are done from left to right

// Replacing Substrings

console.log(string.replaceAll("ode","iam"));
console.log(string);
const user= " Vipin Verma ";
console.log(user.trim());

// trim() method is used to remove the extra spaces from the starting and ending of an string.
// trimStart, trimEnd()

const names="Rohit Mohit Suraj Rohan Roshini";
console.log(names.split(" "));

// It returns an new array.









