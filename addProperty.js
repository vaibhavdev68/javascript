const readlineSync = require("readline-sync");
const key = readlineSync.question("What do you want to know about us(name/age/city)");


const obj = {
    name: "Vaibhav" , 
    age: 23,

};
obj.city = "Varanasi";

obj.state = "up";
console.log(obj[key]);
