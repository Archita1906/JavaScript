//array-->elements can be of any type 

// const array=[0,1,2,3,4,5,6]
 
/*const a=new Array(1,2,3,4,5,6);
/*console.log(a[3]);
//ARRAY METHODS
a.push(11);
a.push(10);
console.log(a);
console.log(a.pop());
console.log(a);
//adds element at the start
a.unshift(12);
console.log(a); 
//removes the element at 0th index
a.shift();
console.log(a); 
//.includes(),.indexOf(),
//using join changes the type of array 

const newA= a.join()
console.log(newA)
console.log(typeof newA)*/

//slice ,spice 
/*
console.log("A-->",a)
//slice it does not manipulates the original array and return the array from 1 to 3-1
const myn1 = a.slice(1,3);
console.log(myn1)
console.log("B-->",a);
//splice it manipulates the original array and  it return the arry 1 to 3
//and also reomve those element from the array
const myn2 = a.splice(1,3);
console.log(myn2)
console.log("C-->",a);*/

const marvel=["ironman","thor","spiderman","hulk"]
const dc=["superman","flash","batman"]
// //this creates array inside array
// marvel.push(dc);
// console.log(marvel)
//it merges and both the array and return the new array
// const all=marvel.concat(dc);
// console.log(all)

//using spread operator it spreads the elements 

const all=[...marvel,...dc];
console.log(all)

console.log(Array.isArray("Archita"))
//converts the input to string
console.log(Array.from("Archita"))
//object can also be converted to array here we need to specify on what basis we need to amke the array 
// whether it is key or value below we didn't sepecify that is why it returned empty array
console.log(Array.from({name:"Archita"}))//intresting