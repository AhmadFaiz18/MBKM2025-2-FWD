class Kendaraan{
    constructor(merk,tahun){
        if (this.constructor === Kendaraan){
            throw new Error("Kelas Kendaraan tidak bisa dibuat oleh instance langsung!");
        }
        this.merk = merk;
        this.tahun = tahun;
    }

    deskripsi(){
        throw new Error("Method 'deskripsi() harus diimplementasikan di subclass!");
    }
}

class Mobil extends Kendaraan {
    constructor(merk, tahun, kecepatan) { 
        super(merk, tahun); 
        this.kecepatan = kecepatan; 
    } 
    // Override method abstrak 
    deskripsi() {
        return `Mobil ${this.merk} 
(${this.tahun}) melaju dengan kecepatan 
${this.kecepatan} km/jam.`; } }  

class Motor extends Kendaraan { 
    constructor(merk, tahun, bahanBakar){ 
        super(merk, tahun); 
        this.bahanBakar = bahanBakar; } 
        // Override method abstrak
    deskripsi() { 
        return `Motor ${this.merk}
(${this.tahun}) menggunakan bahan bakar 
${this.bahanBakar}.`; 
  } 
 }

 const mobil1 = new Mobil ("Toyota", 2022, 180); 
 console.log(mobil1.deskripsi());

 const motor1 = new Motor ("Honda", 2020, "Bensin");
 console.log(motor1.deskripsi());

 try { 
    const kendaraanBaru = new 
    Kendaraan ("Generic", 2023); 
} catch (error) { 
    console.log(error.message); 
}