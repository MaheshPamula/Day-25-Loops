

// Task:

// 1.Checking stock availability until quantity run out.

// 2.Sum of Number from 1 to 20.

// 3.Reverse Countdown 10 to 1.

// 4.Sum of even Number, 1 to 50.

//1.Checking stock availability until quantity run out.

//let stock = 10;
//  let customer = 1;

//  while (stock > 0) {   console.log("Customer " + customer + " buy 1 item");  stock = stock - 1;
//  console.log("Remaining Stock:" + stock);
//   customer++
// }




//2.Sum of Number from 1 to 20.

let sum = 0;
for (let i = 1; i <= 20; i++) {
    sum = sum + i;
}
console.log(sum);



//3.Sum of even Number from 1 to 50.

let a = 50;
let even =0;

for (i=0; i<=a; i++){
    if(i%2==0){
        even = even + i;
    }
}

console.log("count:",even)


//4.Reverse Countdown 10 to 1.

let j = 10;

for(j=10; j>=1; j--){
    console.log("count:",j)
}


}
