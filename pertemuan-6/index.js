// // Array & Object in JS
// // 1. Array
// //Cara 1. Array Literal
// let students = ["John", "Jack", "Jane", "Peter"];
// let john = ["John Doe", 30, true, [80, 90, 100]];
// // Cara 2. Kata Kunci "new"
// let employes = new Array("John", "Jack", "Jane", "Peter");


// //Menampilkan semua element array sekaligus
// console.log(students);
// // Menampilkan salah satu element berdasarkan index
// console.log(students[2]);
// john[2] = false;
// console.log(john);
// //menampilkan element terakhir dalam array
// console.log(students.length);
// console.log(students[students.length - 1]);

// let array = [1, 2, 3, "Hello", false, true];

// console.log(array.toString);
// //join
// console.log(array.join(" "));
// //pop
// array.pop();
// console.log(array);
// //push
// array.push("Selamat Pagi");
// console.log(array);
// //shift
// array.shift();
// console.log(array);
// //unshift
// array.unshift("Selamat Pagi");
// console.log(array);
// //splice() - tambah atau hapus element ditengah
// array.splice(3, 0, 4)
// console.log(array);
// array.splice(4, 1, "Hello World");
// console.log(array);
// //slice()- ambil element array dan simpan ke array yang baru
// array.slice();
// let numbers = array.slice(1, 4);
// console.log(numbers);
// //concat()- menggabungkan array
// let num1 = [1, 2, 3,]
// let num2 = [4, 5, 6,]
// let num3 = [7, 8, 9,]
// let combinedNumbers = num1.concat(num2, num3);
// console.log(combinedNumbers);


//2. Object
let john = {
    fullName: "John Doe",
    age: 30,
    isActive: true,
    grade: [80, 90, 100],
    address: {
        street: "Jl. Arnold mononutu",
        city: "Minahasa Utara",
        province: "Sulawesi Utara",
    },
    sayHello: function () {
        console.log("Hello my name is" + this.fullName);
    },
};

//cara akses semua element dalam object
console.log(john);

console.log(john.fullName);
console.log(john.grade[1]);
console.log(john.address.city);
john.sayHello();

//bracket location
console.log(john["fullName"]);
console.log(john["grade"][1]);
console.log(john["address"]["city"]);
john["sayHello"]();


john.age = 35;
john.job = "Programmer"; //menambah property
delete john.isActive; // menghapus property]
console.log(john);