// Homework
// 1. Type va Interface yaratish
interface User {
    name: string;
    age: number;
    email?: string;
}

const user1: User = {
    name: "Laziz",
    age: 20,
    email: "laziz@gmail.com"
};
// console.log(user1);

// 2. Funksiyaga tip berish
function addNumbers(a: number, b: number): number {
    return a + b;
}
// console.log(addNumbers(5, 10));

// 3. Enum yaratish
enum Days {
    Dushanba = "Dushanba",
    Seshanba = "Seshanba",
    Chorshanba = "Chorshanba",
    Payshanba = "Payshanba",
    Juma = "Juma",
    Shanba = "Shanba",
    Yakshanba = "Yakshanba"
}
// console.log(Days.Dushanba);

// 4. Generik funksiya
function getArrayLength(arr: unknown[]): number {
    return arr.length;
}
// console.log(getArrayLength([1, 2, 3]));
// console.log(getArrayLength(["a", "b", "c"]));

// 5. Literal turlar
let status1: "start" | "stop" = "start";
// console.log(status1);


// 6. Union va Intersection
interface Dog {
    bark: boolean;
}
interface Cat {
    meow: boolean;
}
type Pet = Dog & Cat;

const myPet: Pet = {
    bark: true,
    meow: false
};
// console.log(myPet);

// 7. Tip Guard
function stringOrNumber(value: string | number): string | number {
    if (typeof value === "string") {
        return value.toUpperCase();
    } else {
        return value ** 2;
    }
}
// console.log(stringOrNumber("hello"));
// console.log(stringOrNumber(5));

// 8. Class
class Car {
    brand: string = "";
    year: number = 0;
}
const myCar = new Car();
myCar.brand = "BMW";
myCar.year = 2024;
// console.log(myCar);

// 9. Optional va Readonly
interface Product {
    readonly id: number;
    name: string;
    price?: number;
}
const product1: Product = {
    id: 1,
    name: "Laptop",
    price: 1200
};
console.log(product1);

// 10. Tuple
let userInfo: [number, string] = [18, "Lazizbek"];
// console.log(userInfo[0], userInfo[1]);
