export class ProdukModel{
    constructor(){
        this.produkList = [];
    }
    //fungsi nambah produk
    tambahProduk(namaProduk){
        this.produkList.push(namaProduk);
    }
    //fungsi hapus produk
    hapusProduk(namaProduk){
        this.produkList = this.produkList.filter(produk => produk !== namaProduk);
    }   

    //untuk mendapatkan daftar produk
    getProduk(){
        return this.produkList;
    }
}