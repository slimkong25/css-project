// normal function;

// function favanimal(animal){
//     return animal + " is  my favourite animal"
// }

// const msg = favanimal('goat')
// console.log(msg)

// function sum(para1, para2){
//     return para1 + para2
// }

// alert(sum(1,2))

// // function expressions

// function sayhi(){
//     alert("hello");
// }
// let func = sayhi;
// func();
// sayhi();

// let sayhi = function(){
//     alert("hello");
// };

// //
// function add7(num){
//     return num + 7;
// }

// console.log(add7(10))

// //

// function multiply(num1, num2){
//     return num1 * num2;
// }

// console.log(multiply(2,5));

// // arrow function

// let func = function(arg1, arg2){
//     return expression;
// };

// let sum = (a, b) => a+b;
// alert(sum(1,2));


let answer = parseInt(prompt("Please enter the number you would like to bizzfuzz up to: "));

for( let i = 1;i<=answer;i++){
    if(i%3 === 0 && i %5 === 0){
        console.log("fizzbuzz");
    }
    else if(i%3 === 0){
        console.log("fizz");
    }else if(i%5 === 0){
        console.log("Buzz");
    }else{
        console.log(i);
    }
}