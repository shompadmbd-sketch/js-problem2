const numbers = [ 45, 65, 23, 98, 19];


// for(let i = 0; i< numbers.length; i++){
//     const number = numbers[i];
//     console.log(number)
// } 

// alternative

for(const number of numbers){   // for of use kora hoi array moghe loop ekta ekta kore pete hole eita use kora hoi
    // console.log(number)

}

const products = [
    {id: 1, name: 'Walton phone', price: 19000 },
    {id: 2, name: 'xiami phone one night', price: 19000 },
    {id: 3, name: 'Iphone', price: 19000 },
    {id: 4, name: 'mac book air', price: 119000 },
    {id: 5, name: 'lenvo yoga laptop 2025', price: 19000 },
    {id: 6, name: 'Dell inspiron laptop', price: 19000 },
    {id: 7, name: 'Samsung note 7', price: 19000 },
    {id: 8, name: 'Nokia old age phone gone', price: 19000 },
  
];

// for(const product of products){
//     console.log(product);
// }

function matchedProducts(product, search){
    const matched = [];
    for(const product of products){
        if(product.name.toLowerCase().includes(search.toLowerCase())){         // protekta modhe search  korar jonno include use korbo
           matched.push(product);
        } 
    }
    return matched;
}
const result = matchedProducts(products, 'laptop'); // product er modhe theke phone khuje dibe
console.log(result);