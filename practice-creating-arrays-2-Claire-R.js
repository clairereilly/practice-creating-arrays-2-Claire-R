let greetingArray = Array(7).fill("Hello");

console.log(greetingArray);

greetingArray[2] = "Hi";
greetingArray[4] = 9;

console.log(greetingArray);

let byTensArray = Array(5);

for (let i = 0; i < byTensArray.length; i++) {
    byTensArray[i] = i*10;
}

console.log(byTensArray);