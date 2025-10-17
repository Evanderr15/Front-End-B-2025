// // //JavaScript Function

// // //cara 1. Function Declaration
// // function greetings() {
// //     console.log("Hello World")
// // }
// // greetings() //call function

// // //2. Function Expression
// // let greetings2 = function () {
// //     comsole.log("Hello Wrod 2")
// // }
// // greetings2()

// //Function with return value (output) and argument
// // function greetings(fullName){  //fullName = parameter
// //     return "Hello" + fullName
// // }
// // let ouput = greetings("John")
// // console.log(output)

// //Global, local, block scope variable
// let x = 10 //global variable 
// console.log(x)
// function func1(){
//     console.log(x)
//     if (true){
//         console.log(x)
//     }
// }
// func1()

//Mini Exercise
//Buatlah fungsi yang menghitung BMI dimana input adalah berat dan tinggi dan outputnya adalah BMI
function hitungBMI(tinggi, berat) {
    let BMI = berat / (tinggi * tinggi)
    return BMI
}
let hasil = hitungBMI(1.62, 47)
console.log("BMI =" + " " + hasil)
