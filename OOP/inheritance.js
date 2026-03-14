class Vehicle{
    constructor(brand, model, year){
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    getInfo(){
        return `${this.brand} ${this.model}, Tahun: ${this.year}`;
    }
}

class Car extends Vehicle{
    constructor(brand, model, year, doors){
        super(brand,model,year);
        this.doors = doors;
    }
    getCarInfo(){
        return `${this.getInfo()}, Pintu: ${this.doors}`;
    }
}

class Motorcycle extends Vehicle{
    constructor(brand, model, year, type){
        super(brand,model,year);
        this.type = type;
    }
    getMotorcycleInfo(){
        return `${this.getInfo()}, Tipe: ${this.type}`;
    }
}

let myCar = new Car("Toyota", "Carolla", 2022, 4);
console.log (myCar.getCarInfo());
// Output: Toyota Corolla, Tahun: 2022, Pintu: 4  
let myMotorcycle = new Motorcycle("Honda", "Ninja", 2023, "Sport");
console.log (myMotorcycle.getMotorcycleInfo());
  