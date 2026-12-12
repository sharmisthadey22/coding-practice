const arr = Array.from({length: 10}, ()=> Math.floor(Math.random() * 100) + 1);
console.log("Before:",arr);

const  [i,j] = [1,3];
[arr[i], arr[j]] = [arr[j], arr[i]];
console.log("After:",arr);