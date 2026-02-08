// number nai kintu object ache 
const phones = [
    {name: 'samsung', price: 20000,  camera: '12mp', color: 'black'}, // eita ekta upadan . array modhe string thakte pare,  arary modhe object thakte pare, array modhe array o thakte pare
    {name: 'xoami', price: 18000,  camera: '12mp', color: 'black'},
    {name: 'opp', price: 30000,  camera: '12mp', color: 'black'},
    {name: 'Iphone', price: 100000,  camera: '12mp', color: 'black'},
    {name: 'walton', price: 31000,  camera: '12mp', color: 'black'},
    {name: 'Htc', price: 27000,  camera: '12mp', color: 'black'},
]
// object ache

//lowest price
// function getCheapest(phones){
//     let min = phones[0];
//     for(const phone of phones){
//         if(phone.price < min.price){
//             min = phone;
//         }
//     }
//     return min;
// }
// const cheap = getCheapest(phones);
// console.log('cheapest phone is:', cheap);

// heightes price 
function getCheapest(phones){
    let max = phones[0];
    for(const phone of phones){
        if(phone.price > max.price){
            max = phone;
        }
    }
    return max;
}
const highprice = getCheapest(phones);
console.log('cheapest phone is:', highprice);

