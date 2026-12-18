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

const newname= myname.substring(0,5);
console.log(newname);

const myname2=myname.slice(-5,4);
console.log(myname2);

// trim is used to remov eleading and trailing spaces from the string
const myname3="   Archita   ";
console.log(myname3.trim());
// there are also trimStart and trimEnd
console.log(myname3.trimStart());
console.log(myname3.trimEnd());

//replace is used to replace a character in the string
const myname4="Archita";
console.log(myname4.replace("A","a"));
//icludes is used to check if a character is present in the string or not
const myname5="Archita";
console.log(myname5.includes("A"));
console.log(myname5.includes("a"));
// split is used to split a string into an array of substrings
const myname6="ArchitaBajpai";
console.log(myname6.split("-"));