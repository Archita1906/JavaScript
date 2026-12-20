//Dates 
let my_date=new Date();
console.log(my_date);
console.log(my_date.toDateString());
console.log(my_date.toTimeString());
console.log(my_date.toISOString());
console.log(my_date.toJSON());
console.log(my_date.toLocaleDateString());
console.log(my_date.toLocaleTimeString());
console.log(my_date.toLocaleString());

//FOR CRERATING YOUR OWN DATE OBJECT WE CAN USE THE CONSTRUCTOR OF DATE OBJECT
//new Date(year,month,day,hours,minutes,seconds,milliseconds)

let mycreated_date=new Date(2024,5,10,12,30,45);
console.log(mycreated_date.toDateString());
console.log(mycreated_date.toTimeString());

//ANOTHER WAY OF CREATING DATE OBJECT IS USING STRING
//it can also be done in form of MM/DD/YYY

let mycreated_date2=new Date("2024-06-10");
console.log(mycreated_date2.toLocaleString());
let mycreated_date3=new Date("2024-06-10T12:30:45");
console.log(mycreated_date3.toLocaleString());

//TIME STAMP--usually used when we needd to create qizes and want time stamp etc

let timeStamp= Date.now();
console.log(timeStamp);
//for getting the exact time om that date ans comes in millisecond
console.log(mycreated_date3.getTime());
console.log(Math.floor(Date.now()/1000));//to convert it into second


let newDate1= new Date();
//to get only month
console.log(newDate1.getDate());
console.log(newDate1.getDay());
console.log(newDate1.getFullYear());
console.log(newDate1.getHours());

//console.log(`${newDate1.getDate.now()} and the time is ${newDate1.getHours()}`);

anyDate.toLocaleDateString("default",{
    weekday: "long",
})