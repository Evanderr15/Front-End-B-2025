// IIFE & Callback Function
// 1. IIFE (Immendiately Invoked Function Expression)
// self-executing anonymous Function
// (function (){
//     console.log("Hello Word");
// })()

// IIFE with parameter & return value
// (function (fullName){
//     console.log("Hello" + fullname);
// })("John Doe")

// let output = (function (fullName){
//     return "Hello" + fullname;
// })("John")

//2. Callback Function
// function passed into another function as an argument

// function greetings(Callback){
//     Callback();
// }
// //callback function must be an anonymous function
// greetings(function(){
//     console.log("Hello Callback");
// });


// function greetings(Callback){
//     Callback("John Doe");
// }
// //callback function must be an anonymous function
// greetings(function(fullName){
//     console.log("Hello" + fullName);
// });

function greetings(Callback){
  let result = Callback("John Doe");
  return result;
}
//parameter must be an anonymous function
let output = greetings(function(fullName){
    return "Hello" + fullname;
});
console.log(output);

// exercise #01
// Buatlah program menhitung BMI dimana menggunakan
// 1. IIFE
// 2. Callback Function
// yang memiliki parameter dan return value
