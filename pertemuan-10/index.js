//Rest Parameter & Spread Operator
//1. Rest Parameter

//tanpa rest parameter
// const funct1 = (param1, param2, param3, param4, param5) => {
//     console.log(param1, param2, param3, param4, param5);
// };

// const funct1 = (param1, param2, param3, param4, param5) => {
//     const arr = [param1, param2, param3, param4, param5];
//     console.log(arr);
// };


// const funct1 = (param1, param2, param3, param4, param5, param6, param7, param8) => {
//     const arr = [param1, param2, param3, param4, param5, param6, param7, param8];
//     let hasil = 0;
//     arr.forEach(item => hasil += item)
//     console.log(hasil);
// };

// funct1(1, 2, 3, 4, 5, 6, 7, 8);

// dengan Rest Parameter
// bertipe array
//harus ada di akhir dari parameter
// const funct1 = (param1, param2, ...rest) => {
//     let hasil = 0;
//     rest.forEach((item) => hasil += item)
//     console.log(hasil);
// };

// funct1(1, 2, 3, 4, 5, 6, 7, 8);

//Spread Operator
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(...numbers);


//Kegunaan Spread
//1. Duplikasi array

const numbers2 = [...numbers];
console.log(numbers2);

//2. Menggabungkan array
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

let combineArr2 = [...arr1, ...arr2, ...arr3];
console.log(combineArr2);


//kegunaan spread operator pada object
//duplikasi object
const student1 = {
    firtsName:"John",
    status: "active",
};

const student2 ={ ...student1, address: "Manado"};
console.log(student2);

//menggabungkan object
const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};

const combineObj = {...obj1, ...obj2};
console.log(combineObj);
