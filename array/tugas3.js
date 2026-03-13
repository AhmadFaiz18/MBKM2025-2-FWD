//Array Produk Toko
let produkToko = [
    {id: 1, nama:"Laptop", harga:7000000, stok:5},
    {id: 2, nama:"Mouse", harga:200000, stok:10},
    {id: 3, nama:"Keyboard", harga:350000, stok:7},
];

//fungsi menampilkan produk
function menampilkanProduk(){
    console.log("Daftar Produk:"); 
    produkToko.forEach(function(produk){
        console.log(
            "ID: " + produk.id +
            ", Nama: " + produk.nama + 
            ", Harga: " + produk.harga + 
            ", Stok: " + produk.stok 
        );
    });
}

//Fungsi menambah produk
function menambahkanProduk(nama, harga, stok    ){
    let idBaru = produkToko.length + 1;

    let produkBaru = {
        id: idBaru,
        nama: nama,
        harga: harga,
        stok: stok
    };

    produkToko.push(produkBaru);
    console.log("Produk berhasil ditambahkan");
}

//fungsi menghapus Produk
function menghapusProduk(id){
    produkToko = produkToko.filter(function(produk){
        return produk.id !== id;
    });
    console.log("Produk berhasil dihapus");
}

menampilkanProduk();
console.log("\nTambah Produk:"); 
menambahkanProduk("Monitor", 1500000, 4);

menampilkanProduk();
console.log("\nHapus Produk ID 2:");
menghapusProduk(2);
menampilkanProduk();





