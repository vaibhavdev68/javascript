// sum of all number from 1 to 20;
// let sumNum = 0;
// function sum(){
//   for(let i =1; i<=20; i++)
//      sumNum+= i;

// }
// sum();
// console.log(sumNum);\


function calculateSum(min, max){   
    let  sum = 0;
   for(let i = min; i<=max; i++){
     sum+=i
   }
//    console.log(sum); 
 return sum;
}
const result = calculateSum(1,20);
console.log(result);
const output = calculateSum(20,100);
console.log(output);

  