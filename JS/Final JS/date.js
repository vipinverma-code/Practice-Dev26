// Date is a Object in js 
const date= new Date();
console.log(date);
console.log(date.toString());
console.log(date.toLocaleString());

console.log(date.getDate());
console.log(date.getDay());
console.log(date.getMonth());
// it returns the actual value of month i.e. current month-1;
// month starts from 0 
// day starts from 1 index i.e, Monday

const now = new Date(2026,11,9);
console.log(now); 



// Another way to create the date

const now1 = Date.now();
console.log(now1);
const dates = new Date(1796756549551);
console.log(dates.toString());
// it returns the value in milliseconds.
// 1796756549551 Timestamp

console
