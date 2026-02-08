//const numbers = [300, 100, 700, 1200];


const products = [
    {name: 'shampoo',  price: 300},
    {name: 'chiruni',  price: 100},
    {name: 'shirt',  price: 700},
    {name: 'pant',  price: 1200}
]

function getshoppingTotal(products){     // array name sob somoy e plure e hoi
    let total = 0;  // amra object rakhinai. amra ekhane product er dam ta dhore nichi zero 
    for(const product of products ){
       total = total + product.price; // ekane product er sathe price multiply kore dibo
    }
    return total;
}

const total = getshoppingTotal(products);
console.log('total ajke khosabe', total);
