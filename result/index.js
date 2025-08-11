"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let username = "john";
username = "jane";
let x = 10;
// console.log(username)
// console.log(x)
let array = [12, 1, 0, 9];
let array2 = ["effzef", "faff", "ffeaf", "fhfmj"];
let users = ["", false, 4];
var status;
(function (status) {
    status[status["pending"] = 0] = "pending";
    status[status["canceled"] = 1] = "canceled";
    status[status["received"] = 2] = "received";
})(status || (status = {}));
let orderStatus = status.pending;
// console.log(orderStatus)
let b;
b = 4;
// let id: number | string =4
let id = 4;
let array3 = [1, "hello", 4, false];
let john = { id: "123" };
let jane = { name: "jane", age: 29 };
let david = { id: "6", name: "david", age: 45 };
let tshirt = {
    title: "tshirt adidas",
    price: 100,
    colors: ["black", "white", "red"]
};
// function add(x:number,y:number):string{
//     return (x+y).toString()
// }
// console.log(typeof(add(3,5)))
function changeArray(arr) {
    arr.push(8);
    console.log(arr);
}
let z = [1, 2, 3];
// changeArray(z)
// console.log(z)
class Car {
    model;
    speed;
    constructor(model, speed) {
        this.model = model;
        this.speed = speed;
    }
    run() {
        console.log("this car is running " + this.speed + " km/h");
    }
}
let car1 = new Car("BMW", 200);
// console.log(car1.run())
function add(x, y) {
    return (x + y).toString();
}
function add2(x) {
    return x;
}
console.log(typeof (add2("hello")));
console.log(typeof (add2(3)));
