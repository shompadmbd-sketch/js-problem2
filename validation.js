// function multiply(num1, num2){
//     if (typeof num1 !== 'number' || typeof num2 !== 'number'){
//      return 'please provide a number'
//     }
//     const mult = num1 * num2;
//     return mult;
// }

// const result = multiply (5, 'seven');
// // console.log(result);

// function fullname( first, second){
//     if(typeof first !== 'string'){
//         return 'first name should be a string';
//     }
//     else if(typeof second !== 'string'){
//         return 'second name should be a string';
//     }
//     const full = first + ' ' + second;
//     return full;
// }
// const full = fullname('raihan', 'sohan');
// console.log(full);

// object name kisu declar korlam
//js array is a object
function getPrice(product){
    if(typeof product !== 'object'){
        return 'please provide an object' ;
    }
    const price = product.price ;
    return price;
}
//  const price = getPrice({name: 'chulkanir dandi', price: 35, color: 'blue'});
const price = getPrice(5);
// console.log(price);

function getSecond(numbers){
    // array check korar upai
    if(Array.isArray(numbers) === false){
        return 'please provide an array'

    }
    const second = numbers[1];
    return second;
}
// const second = getSecond([1, 25, 69])
const second = getSecond([45, 61, 2])
console.log(second);