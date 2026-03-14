class Produk{
    constructor(nama,harga){
        this.nama = nama;
        this.harga = harga;
    }

    getHarga(){
        return this.harga;
    }
    setHarga(hargaBaru){
        if (hargaBaru > 0){
            this.harga = hargaBaru;
        }else{
     console.log("Harga tidak boleh negatif!");
        }
    }
}
const tv = new Produk("Televisi", 5000000);
console.log(tv.getHarga()); //5000000
tv.setHarga(3000000);
console.log(tv.getHarga()); //3000000
console.log(tv._harga); //TIDAK DISARANKAN
