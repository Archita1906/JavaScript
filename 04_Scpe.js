//SCOPE
//Global Scope-->variables can be used anywhere
var c=300
//local scope-->variables can be used inside a block not outside it 
if(true){
    let a=10
    const b=12
    var c=14
}
// console.log(a)//error-->scope local
// console.log(b)//error-->scope local
console.log(c)//o/p-->14-->scope global
//NESTED SCOPE
function one(){
    const user="hitesh"
    function two(){
        const web="yt"
        console.log(user)
    }
    //console.log(web)//gives eroor scope changes 
    two()
}
one()

console.log(add(5))
function add(val){
    return val+1
}
//add(5)
addtwo(5)//gives error 
//here comes the concept of hoisting means where
//where and when the function call is being made 
//above func is declares normally 
//but below it is stored in variable hnace it cannot be called above the definiton 
const addtwo = function (num){
    return num +2
}
//addtwo(5)

















