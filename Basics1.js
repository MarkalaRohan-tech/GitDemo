let arr = [30240, 20160, 10080, 5];
let count = 0;
for (let i = 0; i < arr.length; i++){
    for (let j = i + 1; j < arr.length; j++){
        if ((arr[i] + arr[j]) % 10080 === 0) {
            count++;
        }
    }
}

console.log(count);