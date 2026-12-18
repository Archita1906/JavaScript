//const score = 100;

const num=new Number(100);
console.log(num);
console.log(num.toString());
console.log(typeof num);
//for decimal places we can use toFixed() method
console.log(num.toFixed(2));
//for precision we use toPrecision()
let score=100.8955662;
console.log(score.toPrecision(5));
let hundred=100000000;    
//commonly in us format
console.log(hundred.toLocaleString());
//for indian fornmat ew use en-IN
console.log(hundred.toLocaleString("en-IN"));

/*MAX_VALUE is the maximum value that can be represented in js
MIN_VALUE is the minimum value that can be represented in js
POSITIVE_INFINITY is the value that represents positive infinity
NEGATIVE_INFINITY is the value that represents negative infinity
NaN is the value that represents Not a Number
MAX_SAFE_INTEGER is the maximum safe integer in js
MIN_SAFE_INTEGER is the minimum safe integer in js
*/
//*********************MATH*********************//
console.log(Math.PI);
console.log(Math.round(4.7));//rounds to nearest integer
console.log(Math.floor(4.7));//rounds down the number
console.log(Math.ceil(4.7));//rounds up the number
console.log(Math.trunc(4.7));//removes decimal part
console.log(Math.pow(2,3));
console.log(Math.sqrt(16));
console.log(Math.abs(-4.7));//makes -ve +ve

console.log(Math.min(4,7,1,9,0));
console.log(Math.max(4,7,1,9,0));

console.log(Math.random());//gives random number between 0 and 1
console.log(Math.random()*10);//gives random number between 0 and 9
console.log(Math.random()*10+1);//gives random number between 1 and 10 adding 1 avoids 0
//usonng Math.floor() we can get random number between 1 and 10
console.log(Math.floor(Math.random()*10+1));

const max=20;
const min=10;
console.log(Math.floor(Math.random()*(max-min+1)+min));//gives random number between 10 and 20
