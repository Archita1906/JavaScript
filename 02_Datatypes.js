"use strict";//treat all JS code as newer version
// alert("Welcome to JS");
// alert(3+3); we are using node.js,not browser

/*let name="Archita";//string
let age=21;//int
let isLoggedIn=true;//boolean*/

//number =>2^53 range
//bigint is used for laregr number 
//string =>""
//boolean =>true/false
//null =>empty value it is a stand alone value,it is a representation of of an empty string
//undefined=>value is not assigned to variable
//symbol =>unique valuemostly used in react

/*object =>key value pair it is a collection of data
null is a typeof object 
*/

/*let sc="Archita";
console.log(typeof null);//object
console.log(typeof undefined);//undefined

let valInNumb=Number(sc);
console.log(valInNumb);//NaN
console.log(typeof valInNumb);//number
*/
//"33" => 33
//"33abc" => NaN
//null => 0
//undefined => NaN
//"Archita" => NaN
//true=1
//false=0
// typeof NaN is number only 

/*let val="jff";
 let boolval=Boolean(val);
console.log(boolval);
// 1=> ftrue
//0=> false
//"" => false
//"fdfdf" => true

let snum=33;
let strnum=String(snum);
console.log(strnum);
console.log(typeof strnum);*/
//***************operations***************

let value=3;
let negvalue=-value;
console.log(negvalue);

let str1="Hello";
let str2=" World";
let str3=str1+str2;
console.log(str3);
console.log("1"+1);//11
console.log(1+"1");
console.log("1"+"1");//11
console.log("1"+1+1);//111
console.log(1+1+"1");//21

console.log(true);
console.log(+true);//1 not a good practise 
console.log(+"");//0

