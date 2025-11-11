

// Task:

// 1.Checking stock availability until quantity run out.

// 2.Sum of Number from 1 to 20.

// 3.Reverse Countdown 10 to 1.

// 4.Sum of even Number, 1 to 50.







//Sum of Number from 1 to 20.

let sum = 0;
for (let i = 1; i <= 20; i++) {
    sum = sum + i;
}
console.log(sum);



//Sum of even Number from 1 to 50.

let a = 50;
let even =0;

for (i=0; i<=a; i++){
    if(i%2==0){
        even = even + i;
    }
}

console.log("count:",even)


//Reverse Countdown 10 to 1.

let j = 10;

for(j=10; j>=1; j--){
    console.log("count:",j)
}