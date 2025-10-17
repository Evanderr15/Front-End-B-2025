//JavaScriot Conditional & Loop
//1. JavaScriot Conditional (percabangan)
//a. if-else
// let suhu = 38
// if (suhu >= 37){
//     console.log("suhu Panas");
// } else {
//     console.log("suhu normal");
// }

// //b.if - else if - else
// //Jika nilai 91-100 nilai A
// //Jika nilai 81-90 nilai B
// //Jika nila 71-80 nilai C
// //Jika nilai <= 70 nilai D

// let nilai = 85;
// if (nilai >= 91 && nilai <= 100) {
//     console.log("Nilai A");
// } else if (nilai >= 81 && nilai < 91){
//     console.log("Nilai B");
// } else if (nilai >= 71 && nilai < 81){
//     console.log("Nilai C");
// } else {
//     console.log("Out of range");
// }


// //c. Switch-case
// let hari = 7;
// switch(hari) {
//     case 1: //if (hari === 1)
//         console.log("Minggu");
//         break;
//     case 2: //if (hari === 1)
//         console.log("Senin");
//         break;
//     case 3: //if (hari === 1)
//         console.log("Selasa");
//         break;
//     case 4: //if (hari === 1)
//         console.log("Rabu");
//         break;
//     case 5: //if (hari === 1)
//         console.log("Kamis");
//         break;
//     case 6: //if (hari === 1)
//         console.log("Jumat");
//         break;
//     case 7: //if (hari === 1)
//         console.log("Sabtu");
//         break;
//     default:
//         console.log("Out of range")
// }


//2. JavaScript Loop
//a. for-loop
// for (let i = 0 ; i <= 7; i++) {
//     console.log(i);
// }

// //b.while-loop

// let i = 1
// while (i <= 10) {
//     console.log(i);
//     i++;
// }


//c. do-while loop
// let i = 1;
// do {
//     console.log(i);
//     i++;
//  }while (i <= 10);

 //Array bilt-in method
 let numbers = [1, 2, 3, 4, 5];

 console.log(numbers);

//  for (let i = 0; i < numbers.length; i++) {
//     console.log(numbers[i]);
//  }

 //forEach()
// numbers.forEach(function(value){
//     console.log(value);
// });


// map()
// let output = numbers.map(function(value){
//     return value + 3;
// });
// console.log(output);

//filter()
// let output = numbers.filter(function(value){
//     return value > 4;
// });
// console.log(output);

//find()
let output = numbers.find(function(value){
    return value > 3;
});
console.log(output);