class Car {
  #brand;
  #model;
  speed = 0;
  isTrunkOpen;

  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
    this.speed = 0;
  }

  displayInfo() { 
    const trunkStatus = this.isTrunkOpen ? 'open' : 'closed';

    console.log(`Brand: ${this.#brand}, Model: ${this.#model}, Speed: ${this.speed} km/h (Trunk: ${trunkStatus})`);
  }

  go() {
    if (this.isTrunkOpen) {
      return;
    }

    this.speed += 5;

    if (this.speed > 200) {
      this.speed = 200;
    }
  }

  break() { 
    this.speed -= 5;

    if (this.speed < 0) {
      this.speed = 0;
      console.log('The car has stopped.');
    }
  }

  openTrunk() {
    if (this.speed > 0) {
      return;
    }

    this.isTrunkOpen = true;
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

class RaceCar extends Car {
  acceleration;

  constructor(carDetails, acceleration) {
    super(carDetails);
    this.acceleration = acceleration;
  }

  go() {
    this.speed += this.acceleration;

    if (this.speed > 300) {
      this.speed = 300;
    }
  }

  openTrunk() {
    console.log('Race cars do not have a trunk.');
  }

  closeTrunk() {
    console.log('Race cars do not have a trunk.');
  }
}

const carT = { brand: 'Toyota',model: 'Corolla'};
const carH = { brand: 'Honda', model: 'Civic'};
const carF = { brand: 'Ford', model: 'Mustang' };
const carR = { brand: 'Ferrari', model: '488 GTB' };

const car1 = new Car(carT);
const car2 = new Car(carH);
const car3 = new Car(carF);

const raceCar1 = new RaceCar(carR, 20);


car1.go();
car1.openTrunk();
car1.displayInfo();
car1.break();
car1.openTrunk();
car1.displayInfo();

car2.go();
car2.displayInfo();

car3.go();
car3.displayInfo();

raceCar1.go();
raceCar1.go();
raceCar1.go();
raceCar1.go();
raceCar1.go();
raceCar1.go();
raceCar1.go();
raceCar1.openTrunk();
raceCar1.displayInfo();

car1.brand = 'Nissan'; // This will not change the brand as it's private
car1.displayInfo();