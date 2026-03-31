export class produkView{
    constructor(){
        this.daftarProdukE1 = document.getElementById('daftar-produk');
        this.formE1 = document.getElementById('form-produk');
        this.inputprodukE1 = document.getElementById('input-produk');
    }   

    tampilkanProduk(produkList, controller){
        this.daftarProdukE1.innerHTML = ""; 
        produkList.forEach((produk) =>{
            const li = document.createElement('li');
            li.textContent = produk;
            const tombolHapus = document.createElement('button');
            tombolHapus.textContent = ' Hapus';
            tombolHapus.addEventListener('click', () => {
                controller.hapusProduk(produk);
            });
            li.appendChild(tombolHapus);
            this.daftarProdukE1.appendChild(li);
        });
    }

    bindTambahProduk(controller){
        this.formE1.addEventListener('submit', (event) => {
            event.preventDefault();
            const namaProduk = this.inputprodukE1.value.trim();
            if (namaProduk) {
                controller.tambahProduk(namaProduk);
                this.inputprodukE1.value = "";
            }
        });
    }
}
