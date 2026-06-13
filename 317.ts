class Vehicle {
    status: "stopped" | "started" = "stopped";
    make: string;
    model: string;
    wheels: number;

    constructor(make: string, model: string, wheels: number) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;
    }
    start(): void {
        this.status = "started";
    }
    stop(): void {
        this.status = "stopped";
    }
}

class Car extends Vehicle {
    constructor(make: string, model: string) {
        super(make, model, 4);
    }
}

class MotorCycle extends Vehicle {
    constructor(make: string, model: string) {
        super(make, model, 2);
    }
}

function printStatus(vehicle: Vehicle): void {
    if (vehicle.status === "started") {
        console.log("The vehicle is running.");
    } else {
        console.log("The vehicle is stopped.");
    }
}

const myHarley = new MotorCycle("Harley-Davidson", "Low Rider S");
myHarley.start();
printStatus(myHarley);
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal");
myBuick.wheels = myBuick.wheels - 1;
console.log(myBuick.wheels);
console.log(myBuick.model);

class NCycle<T> {
    status: "stopped" | "started" = "stopped";
    make: T | T[];
    model: T | T[];
    wheels: number;

    constructor(make: T | T[], model: T | T[], wheels: number) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;
    }
    start(): void {
        this.status = "started";
    }
    stop(): void {
        this.status = "stopped";
    }
    print(number: number = 0): void {
        if (!Array.isArray(this.make) && !Array.isArray(this.model)) {
            console.log(`This is a <${this.make}> <${this.model}> NCycle.`)
        } else if (
            Array.isArray(this.make) &&
            Array.isArray(this.model) &&
            this.make[number] &&
            this.model[number]
        ) {
            console.log(
                `This NCycle has a ${this.make[number]} ${this.model[number]} at ${number}.`
            )
        } else {
            console.log("This NCycle was not created properly.");
        }
    }

    printAll(): void {
        if (!Array.isArray(this.make) && !Array.isArray(this.model)) {
            this.print();
            return;
        }

        if (Array.isArray(this.make) && Array.isArray(this.model)) {
            const length = Math.min(this.make.length, this.model.length);

            for (let i = 0; i < length; i++) {
                this.print(i);
            }

            return;
        }

        console.log("This NCycle was not created properly.");
    }
}

// Rudimentary testing Code, not part of the assignment
const testCycle1 = new NCycle < number > (1, 2, 3);
testCycle1.print();
testCycle1.printAll();

const testCycle2 = new NCycle < string > ("This", "That", 4);
testCycle2.print();
testCycle2.printAll();

const testCycle3 = new NCycle < string > ("Make", 10, 4);
testCycle3.print(4);
testCycle3.printAll();

const makes4 = ["Volkswagon", "Tesla", "Audi"];
const models4 = ["Passat", "Model X", "A4"];
const testCycle4 = new NCycle < string[] > (makes4, models4, 4);
testCycle4.print(2);
testCycle4.printAll();

const makes5 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const models5 = [1, 1, 2, 3, 5];
const testCycle5 = new NCycle < number[] > (makes5, models5, 0);
testCycle5.print(7);
testCycle5.printAll();

function add(x: number, y: number): number {
    return x + y;
}
add(testCycle1.make, testCycle5.model[1]);
// Error expected here
add(testCycle2.make, testCycle4.model[1]);[4:08 PM]today's code from the ab from artem
[4:09 PM]This one is Krishna:
[4:09 PM]class Vehicle {
    status = "stopped";
    make: string;
    model: string;
    wheels: number | string;

    constructor(make: string, model: string, wheels: number | string) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;
    }
    start() {
        this.status = "started";
    }
    stop() {
        this.status = "stopped";
    }
}

class Car extends Vehicle {
    constructor(make: string, model: string) {
        super(make, model, 4);
    }
}

class MotorCycle extends Vehicle {
    constructor(make: string, model: string) {
        super(make, model, 2);
    }
}

function printStatus(vehicle: Vehicle) {
    if (vehicle.status === "running") {
        console.log("The vehicle is running.");
    } else {
        console.log("The vehicle is stopped.");
    }
}

const myHarley = new MotorCycle("Harley-Davidson", "Low Rider S");
myHarley.start();
printStatus(myHarley);
console.log(myHarley.make.toUpperCase());

const myBuick = new Car("Buick", "Regal");
if (typeof myBuick.wheels === "number") {
    myBuick.wheels = myBuick.wheels - 1;
}
else {
    myBuick.wheels = 3;
}

console.log(myBuick.wheels);
console.log(myBuick.model);

// --PART--3
class NCycle<T> {
    status = "stopped";
    make: T | T[];
    model: T | T[];
    wheels: number | string;

    constructor(make: T | T[], model: T | T[], wheels: number | string) {
        this.make = make;
        this.model = model;
        this.wheels = wheels;

    }
    start() {
        this.status = "started";
    }
    stop() {
        this.status = "stopped";
    }
    // Create a new method print, which returns nothing and has a single number parameter (either optional or defaulted to 0).

    print(index: number = 0) {
        if (!Array.isArray(this.make) && Array.isArray(this.model)) {
            console.log(`this is a ${this.make} ${this.model} NCycle `);
        }
        else if (
            Array.isArray(this.make) && Array.isArray(this.model) && index in this.make && index in this.model) {
            console.log('this NCycle has a  ${this.make[index]} ${this.model[index]} at ${index}');
        }
        else {
            console.log("this NCycle was not created properly");
        }

    }
    printAll() {
        if (Array.isArray(this.make) && Array.isArray(this.model)) {
            const minLength = Math.min(this.make.length, this.model.length);
            for (let i = 0; i < minLength; i++) {
                this.print(i);
            }
        } else {
            this.print();
        }
    }
}