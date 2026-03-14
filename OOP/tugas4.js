//class Pelanggan
class Pelanggan{
    constructor(nama, nomorTelepon){
        this.nama = nama;
        this.nomorTelepon = nomorTelepon;
        this.kendaraanDisewa = null ;
    }

//method untuk mencatat transaksi penyewaan
    sewaKendaraan(kendaraan){
        this.kendaraanDisewa=kendaraan;
    }

// Method untuk menampilkan informasi pelanggan dan kendaraan yang disewa
    tampilkanInfo() {
        if (this.kendaraanDisewa){
            return`${this.nama} (${this.nomorTelepon}) menyewa ${this.kendaraanDisewa}`;
        }else{
            return `${this.nama} belum menyewa kendaraan`
        }
    }
}

//membuat object pelanggan
const pelanggan1 = new Pelanggan("Ahmad", "0822141414");
const pelanggan2 = new Pelanggan("Faiz", "08234241414");
const pelanggan3 = new Pelanggan("Nasta", "0822353533");

// Method untuk menampilkan informasi pelanggan dan kendaraan yang disewa
pelanggan1.sewaKendaraan("Mobil Toyota Avanza");
pelanggan2.sewaKendaraan("Motor Harley");
pelanggan3.sewaKendaraan("Motor honda beat");

//array menyimpan daftar pelanggan
const daftarPelanggan = [pelanggan1,pelanggan2,pelanggan3];

// Mencatat kendaraan yang disewa oleh masing-masing pelanggan
console.log("Daftar pelanggan yang Menyewa Kendaraan:\n");

daftarPelanggan.forEach(pelanggan => {
    if (pelanggan.kendaraanDisewa){
        console.log(pelanggan.tampilkanInfo());
    }
});