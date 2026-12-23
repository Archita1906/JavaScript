//IMMEDIATELY INVOKED FUNCTION EXPRESSION(IIFE) 


(function a(){
    console.log(`db connected`)
})();

(() =>{
    console.log(`db2 connected`)
})();

((name) =>{
    console.log(`db2 connected ${name}`)
})("John");

















