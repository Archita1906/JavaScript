const user={
    uname:"John",
    price:"999",
    
    //this is used to create the current context 
    welcmmsg:function(){
        console.log(`${this.uname} , Welcome To the Website`)
        console.log(this)
    }
}
// user.welcmmsg()
// user.uname="Sam"
// user.welcmmsg()
//in node envt this belongs to empty object as it is not referring to anything globally
// console.log(this)

// function chai(){
//     uname:"John"
//     console.log(this.uname)//undefined func ke andar no work 
// }
// chai()

const chai= ()=>{
    let uname="Sam"
    console.log(this)//O/P--->{}
}
chai()

//**************************ARROW FUNCTIONS  */

const add1=(num1,num2)=>{

    return num1+num2
 }

//implicit return 
const add=(num1,num2)=> num1+num2

const add2=(num1,num2)=> (num1+num2)

/*curly brace use hue toh return likhna padega and 
agar curved braces use hue toh return nhi likhna padega */
console.log(add1(5,25))
console.log(add(5,25))
console.log(add2(5,25))
//if we need to retur an object 
//without curved brackets it return undefined 
//so we need to wrap it inside the curved brackets 
//object 
const add3=(num1,num2)=> ({username:"John"})
console.log(add3(3,4))

















