arr = [];

arr.push(7);
arr.push(9);
arr.push(3);


arr.push("Hello");

let obj = {};
obj.name = "Steve";
obj.funds = 45.99;
arr.push(obj); 
// console.log(arr);
// console.log(JSON.stringify(arr));

// let jsonString = JSON.stringify(arr);
// console.log(jsonString);

// let jsonObject = JSON.parse(jsonString);
// console.log(jsonObject);


//  arr['blah'] = "Kevin";

 

// arr['blah'] = 3;
//  for(key in arr){
//     console.log(`${key} stores ${arr[key]}`);
//  }
// // for(let index in arr){
// //     console.log(index);
// // }

arr.push('Riya');

let test = arr.splice(1,3, "HAPPY");
console.log(test)
console.log('-----------')
 for(key in arr){
    console.log(`${key} stores ${arr[key]}`);
 }


