//membuat array
let buah = ["pepaya", "mangga", "pisang", 'jambu'];
buah[2]="jambu";
console.log(buah)

//membuat new array
let angka = new Array(10, 20, 30);
console.log(angka)

//membuat array dengan panjang tertentu
let arrKosong = new Array(20);
console.log(arrKosong); // Output: [0, 0, 0, 0, 0]

//Mengisi Array yang Dibuat dengan new array(n)
let arrTerisi = new Array(20).fill(0);
console.log(arrTerisi);  // Output: [0, 0, 0, 0, 0]
//atau
let angkaBaru = new Array(100);
for (let i= 0;i < angkaBaru.length; i++){
    angkaBaru[i] = i + 1;
}
console.log(angkaBaru); // Output: [1, 2, 3, 4, 5]

// Cara yang lebih jelas dan direkomendasikan 
let angka1= [5]; // Array dengan satu elemen: [5] 
let angka2= new Array(5);  //Array dengan panjang5
//tetapi kosong
console.log (angka1); // Output: [5] 
console.log (angka2); // Output: [empty × 5]

//Mengakses Elemen dalam Array
//Elemen dalam array diakses menggunakan indeks (dimulai dari 0)
let hewan = ["Kucing", "Anjing", "Kelinci"];
console.log(hewan[0]); //output kucing
console.log(hewan[1]); //output Anjing
console.log(hewan[2]); //output Kelinci

//Modifikasi dan Menambahkan Elemen Array
let warna = ["Merah", "Hijau", "Kuning"];
warna [1] = "Biru"; // Mengubah "Hijau" menjadi "Biru" 
console.log (warna); // Output: ["Merah", "Biru", "Kuning"]

//LENGTH

//Mengkakses panjang array
let buahh = ["Apel","Jeruk","Mangga"];
console.log(buahh.length);// Output: 3
//mengubah panjang array 
buahh.length = 2;
console.log(buahh); // Output: ["Apel", "Jeruk"]

buahh.length =5;
console.log(buahh); // Output: ["Apel", "Jeruk", <3 empty items>]

//push()
buahh.push("pisang");
console.log (buahh); 
//pop()
buahh.pop();
console.log(buahh);
//unshift()
buahh.unshift("SEMANGKA");
console.log(buahh); 
//shift()
buahh.shift();
console.log(buahh);

//concat()  Menggabungkan dua atau lebih array
//join() Mengubah array menjadi string
//slice() Mengambil bagian tertentu dari array
//splice() Menambah/menghapus elemen di tengah array

//Menggabungkan & Mengubah Array
let number1= [7,8,9];
let number2= [10,11,12];

//concat ()
let hasilGabung = number1.concat(number2);
console.log(hasilGabung); //output [7,8,9,11,12,13]

//join()
let teks = number1.join(" - "); 
console.log(teks); //Output "1-2-3"

//slice()
let potongan = number1.slice(1,3);
console.log(potongan); // [8, 9]

//splice() hapus dan tambah element
number1.splice(1,1,10,20)
console.log(number1)  // [7, 10, 20, 9]

//LOOPING DALAM ARRAY

//FOR
let buahhh = ["Apel", "Mangga", "Jeruk", "Pisang"];
for (let i = 0;i < buahhh.length; i++){
    console.log(buah[i]);
}

//While 
let nomor = [10,20,30,40];
let i = 0;

while (i < angka.length){
    console.log(angka[i]);
    i++;
}

//foreach()
let nama = ["Budi", "Ani", "Siti", "Joko"];
nama.forEach(function(item, Index){
    console.log(`Index ${Index}: ${item}`);
});

//Map 
let nomorr = [1,2,3,4,5];
let nomorrBaru = angka.map(num => num * 2);
console.log(nomorrBaru);

//filter()
let nomorrr = [10, 15, 20, 25, 30];

let nomorrrganjil = nomorrr.filter(num => num % 2 !== 0);
console.log(nomorrrganjil);




