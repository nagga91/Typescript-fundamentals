let username:string="john"

username="jane"
let x:number=10

// console.log(username)
// console.log(x)

let array:number[]=[12,1,0,9]
let array2:string[]=["effzef","faff","ffeaf","fhfmj"]

let users:[string,boolean,number]=["",false,4]

enum status{
    pending,
    canceled,
    received
}
let orderStatus:status= status.pending
// console.log(orderStatus)

let b:unknown
b=4

// console.log(typeof(b))

type mixedtypes = number | string 
// let id: number | string =4
let id: mixedtypes= 4
let array3: (number | string | boolean)[]=[1,"hello",4, false]

type admin ={id:string}
type user ={name:string,age:number}

let john:admin={id:"123"}
let jane:user={name:"jane",age:29}

type superadmin=admin & user

let david:superadmin={id:"6",name:"david",age:45}
// console.log(david)

interface product{
    title:string,
    price:number,
    colors:string[]
}

let tshirt:product={
    title:"tshirt adidas",
    price:100,
    colors:["black","white","red"]
}

// function add(x:number,y:number):string{
//     return (x+y).toString()
// }

// console.log(typeof(add(3,5)))

function changeArray(arr:number[]):void{
    arr.push(8)
    console.log(arr)
}
let z:number[]=[1,2,3]

// changeArray(z)
// console.log(z)

class Car{
    model:string
    speed:number
    constructor(model:string,speed:number){
        this.model=model
        this.speed=speed
    }
    run():void{
        console.log("this car is running "+ this.speed + " km/h")
    }
}

let car1=new Car("BMW",200)
// console.log(car1.run())

function add(x:number,y:number):string{
    return (x+y).toString()
}

function add2<T>(x:T):T{
    return x
}

console.log(typeof(add2<string>("hello")))
console.log(typeof(add2<number>(3)))