//singleton
//Object.create--->Like constructor
//object Literals
const mysym=Symbol("Key1")

const jsuser={
    //by default variable name is string
    name:"Archita",
    //such can be accessed using square brackets as done below
    "Full name": "Archita Bajpai",
    //act as a key--> look in the output to see the differnce 
    [mysym]: "mykey",
    age:21,
    loc:"Lucknow",
    isLogged:false
}

// //accessing objects 
// console.log(jsuser.name)
// //better way 
// console.log(jsuser["name"]);
// console.log(jsuser["Full name"]);
// console.log(jsuser[mysym]);
// //changing values 
// jsuser.age=22
// //locking values so that no changes are made 
// //Object.freeze(jsuser)
// jsuser.age=23//this updation is not done due to freeze function used above 
// console.log(jsuser)

jsuser.greetings=function(){
    console.log("Hello js user")
}
//o/p-->[Function (anonymous)] its is the refernce of the function means function is not executed 
console.log(jsuser.greetings)
console.log(jsuser.greetings())


jsuser.greetings2=function(){
    console.log(`Hello js user ${this.name}`)
}
console.log(jsuser.greetings2())
//*********************************************************************************************

const tinderuser=new Object()//this is singleton object

const tinder_user={}//this is not singleton object
// tinder_user.id="123abc"
// tinder_user.name="sam"
// console.log(tinder_user)

const reg={
    email:"jfnvv@gmail.com",
    fullname:{
        userfull:{
            first:"jndfj",
            last:"hbhc"
        }
    }
}
//optional chaining uses ? it means if fullname does not exist or we get response from api then we need to do this 
//
console.log(reg.fullname?.userfull.last)
//merging of objects 
const obj1={
    1:"a",
    2:"b",
    3:"c"
}
const obj2={
    4:"d",
    5:"e",
    6:"f"
}
//const obj3={obj1,obj2}
//const obj3=Object.assign({},obj1,obj2)
//spread operator
const obj3={...obj1,...obj2}
console.log(obj3)

const user5=[
    {
        id:1,
        name:"jfnv"
    },
    {
        id:1,
        name:"jfnv"
    },
    {
        id:1,
        name:"jfnv"
    }
]
console.log(user5[1].id)
//accessing keys-->result in form of array -->[ '1', '2', '3' ]
console.log(Object.keys(obj1))
//accessing values-->result in form of array-->[ 'a', 'b', 'c' ]
console.log(Object.values(obj1))
//for getting entries--> we get array inside array
console.log(Object.entries(obj1))//[ [ '1', 'a' ], [ '2', 'b' ], [ '3', 'c' ] ]
// to check whetrher a property id tehre or not 
console.log(obj1.hasOwnProperty('name'))//results in true or false
//*******Onject de-Structuring ans json api*****
const course={
    cnmae:"js",
    cost:"666",
    teacher:"chbhj"
}
const {teacher: t}= course
console.log(t)






 



