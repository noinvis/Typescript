var user1 = {
    name: "Laziz",
    age: 20,
    email: "laziz@gmail.com"
};
// console.log(user1);
// 2. Funksiyaga tip berish
function addNumbers(a, b) {
    return a + b;
}
// console.log(addNumbers(5, 10));
// 3. Enum yaratish
var Days;
(function (Days) {
    Days["Dushanba"] = "Dushanba";
    Days["Seshanba"] = "Seshanba";
    Days["Chorshanba"] = "Chorshanba";
    Days["Payshanba"] = "Payshanba";
    Days["Juma"] = "Juma";
    Days["Shanba"] = "Shanba";
    Days["Yakshanba"] = "Yakshanba";
})(Days || (Days = {}));
// console.log(Days.Dushanba);
// 4. Generik funksiya
function getArrayLength(arr) {
    return arr.length;
}
// console.log(getArrayLength([1, 2, 3]));
// console.log(getArrayLength(["a", "b", "c"]));
// 5. Literal turlar
var status1 = "start";
var myPet = {
    bark: true,
    meow: false
};
// console.log(myPet);
// 7. Tip Guard
function stringOrNumber(value) {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    else {
        return Math.pow(value, 2);
    }
}
// console.log(stringOrNumber("hello"));
// console.log(stringOrNumber(5));
// 8. Class
var Car = /** @class */ (function () {
    function Car() {
        this.brand = "";
        this.year = 0;
    }
    return Car;
}());
var myCar = new Car();
myCar.brand = "BMW";
myCar.year = 2024;
var product1 = {
    id: 1,
    name: "Laptop",
    price: 1200
};
console.log(product1);
// 10. Tuple
var userInfo = [25, "Bekzod"];
// console.log(userInfo[0], userInfo[1]);
