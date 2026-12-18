/*console.log("2">1);//true
console.log(null>0);
console.log(null==0);
console.log(null>=0);*/

console.log(undefined>0);
console.log(undefined==0);
console.log(undefined>=0);

//strict check is "==="
//it checks for both value and type

console.log(1==="1");//false
console.log(1===1);//true

//COMPARISONS OF UNDEFINED AND NULL WILL PUT US INTO CONFUSION
//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//Memory created in js 

let myname="Archita";

let newname= myname;
newname="Adhyan";
console.log(myname);
console.log(newname);

let user={
    email:"archita@example.com",
    age:21
} 

let user2=user;

console.log(user2.email);
console.log(user.email);