console.log("--- Challenge 1: Odd Numbers ---");
for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

console.log("\n--- Challenge 2: Multiples of 3 ---");
for (let i = 100; i >= 0; i--) {
    if (i % 3 === 0) {
        console.log(i);
    }
}

console.log("\n--- Challenge 3: Sequence ---");
for (let i = 4; i >= -3.5; i -= 1.5) {
    console.log(i);
}

console.log("\n--- Challenge 4: Sigma ---");
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(sum);

console.log("\n--- Challenge 5: Factorial ---");
let product = 1;
for (let i = 1; i <= 12; i++) {
    product *= i;
}
console.log(product);