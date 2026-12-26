// const numbers = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
// console.log("First row:", numbers[0]); // Row 0 utha na hai
// console.log("Row 1, column 2:", numbers[1][2]); // Row 1, col 2 = 6
// numbers[0][0] = 10; // Pehle update (1 -> 10)
// console.log("After change:", numbers[0]);
// let sum = 0;
// console.log("All values:");
// for (const row of numbers) for (const n of row) { console.log(n); sum += n; } // Har cell visit + add
// console.log(`Sum: ${sum}`);


const numbers = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// 1. First row aur row 1, column 2 (0-based indexing)
console.log("First row:", numbers[0]);
console.log("Row 1, column 2:", numbers[1][2]); // 6

// 2. First row ka first element mutate karke print
numbers[0][0] = 10;
console.log("After change:", numbers[0]);

// 3. Nested loop se har value print + sum accumulate
console.log("All values:");
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  for (let j = 0; j < numbers[i].length; j++) {
    const val = numbers[i][j];
    console.log(val);
    sum += val;
  }
}

console.log(`Sum: ${sum}`);



