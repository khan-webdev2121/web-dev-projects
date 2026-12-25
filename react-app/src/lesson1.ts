const myName: string ="Khan";
const myAge: number = 25;
const isLearning: boolean = true;

console.log(myName);
console.log(myAge);
console.log(isLearning);

const myCity: string= "stuttgart";
const myPrice: number = 100;
const isStudent: boolean = true;

console.log(myCity);
console.log(myPrice);
console.log(isStudent);

function addNumbers(a: number, b: number): number {
    return a+b;
}

console.log(addNumbers(10, 20));

const skills: string[] = ["HTML", "CSS", "React"];
const score: number[] = [80, 90, 100];

console.log(skills);
console.log(score);


interface User {
    name: string;
    age: number;
    isStudent: boolean;
}

const user: User = {
    name: "Khan",
    age: 25,
    isStudent: true,  

};
// Now we can access the properties of the user object in TypeScript using dot notation.
console.log(user);
console.log(user.name);

let userId: string | number = "101";
console.log(userId);

userId = "Khan-101";
console.log(userId);

interface Product {
    name: string;
    price: number;
    discount?: number;
}

const phone: Product = {
    name: "Phone",
    price: 500,
};

console.log(phone);

