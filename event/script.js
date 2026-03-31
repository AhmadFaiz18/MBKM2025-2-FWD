// Data Produk 

let produkList = [
    {id: 1, nama: "Laptop", harga: 10000000 },
    {id: 2, nama: "Smartphone", harga: 5000000 },
    {id: 3, nama: "Tablet", harga: 3000000 },
    {id: 4, nama: "Headphone", harga: 1500000 },
    {id: 5, nama: "Smartwatch", harga: 2000000 }
];

// Menampilkan produk
function tampilkanProduk() {
    const listProduk = document.getElementById("listproduk");
    listProduk.innerHTML = "";

    produkList.forEach(({id, nama, harga}) => {
        const li = document.createElement("li");
        li.innerHTML = `${nama} - Rp ${harga} <button onclick="hapusProduk(${id})">Hapus</button>`;
        listProduk.appendChild(li);
});
}

// Menambahkan produk
function tambahProduk(nama,harga) {
    const idBaru = produkList.length + 1;
    const produkBaru = {id: idBaru, nama, harga};

    produkList = [...produkList, produkBaru];
    tampilkanProduk();
}

//Menghapus Produk
function hapusProduk(id){
    produkList = produkList.filter(produk=>produk.id !==id);
    tampilkanProduk();
}

document.getElementById("tambah").addEventListener("click", () => {
    const nama = document.getElementById("nama").value;
    const harga = document.getElementById("harga").value;

    if (nama && harga) {
        tambahProduk(nama, parseInt(harga));
    }else {
        alert("Nama dan harga produk harus diisi!");
    }
});

// Menampilkan produk awal
tampilkanProduk();


