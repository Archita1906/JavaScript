//Use BackTicks `
const name = "John";
const age = 30;

//old version of string concatenation
console.log(name+age);
//new and better version of string concatenation using backticks 
//Stirng Interpulation
console.log(`My name is ${name} and he is ${age} years old`);

//Another way of declaring string using String constructor  
const myname =new String("Archita");
console.log(myname[1]);
console.log(myname.__proto__);

console.log(myname.toUpperCase());
console.log(myname.charAt(2));
console.log(myname.indexOf("A"));
