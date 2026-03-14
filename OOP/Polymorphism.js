class Kendaraan {
    bergerak(){
        consolo.log("Kendaraan ini bergerak...");
    }
}
//Subclass 1 
class Mobil extends Kendaraan {
    bergerak(){
        console.log("Mobil melaju dijalan raya...");
    }
}
//Subclass2
class Kapal extends Kendaraan{
    bergerak(){
        console.log("Kapal berlayar dilaut...");
    }
}
//Subclass 3 
class Pesawat extends Kendaraan {
    bergerak(){
        console.log("Pesawat terbang di udara...");
    } 
}

const kendaraan1 = new Mobil();
const kendaraan2 = new Kapal();
const kendaraan3 = new Pesawat();

kendaraan1.bergerak();
kendaraan2.bergerak();
kendaraan3.bergerak();

