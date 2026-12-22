//writing only f1 is the reference 
//writing f1() means executing

function f2(a,b){
    console.log(a+b)
}
const res=f2(5,6)
console.log(res)//undefined coz funtion is not returning anything1

//doing htis will not return undefined
function f1(a,b){
    //console.log(a+b)
    let r=a+b
    return r
}
const res1=f1(5,6)
console.log(res1)
//func with objects and array
function calculateCartPrice(...num1){
    return num1
}
//console.log(calculateCartPrice(200,300,400,500))

const u={
    name:"nfv",
    price:199
}
function handleObject(anyobj){
    console.log(`username is ${anyobj.name} and price is ${anyobj.price}`)
}

//handleObject(u)
handleObject({
    name:"nfv",
    price:199
})

const array=[200,300,400,500,600]
function handleArray(gatarray){
    return gatarray[2]
}
console.log(handleArray(array))

