// const student = {
//     name: 'sakib khan', 
//     id: 121, 
//     address: 'movie cinema',
//     isSingle: true,  // object er kono property man ekta array o hote pare .abar object er property ekta object o hote pare.
//     friends: ['Apu', 'Raaz', 'Salman', 'Amir'],
//     movies: [{name: 'no.1', year: 2015}, {name: 'king khan', year: 2018}], // object er property man array hote pare abar se array er modhe object o thakte pare
//     act: function(){  // object er modhe ekta function o hote pare
//         console.log('acting like Sakib Khan')
//     },
//     car: {  // car ekta object
//         brand: 'tesla',
//         price : 5000000,
//         made: 2025,
//         manufacturer: {
//          name: 'tesla',
//          ceo: 'Elon Mask',
//          country: 'USA'
//         }
//     }
// }
// console.log(student.car);

const nayok = {
    name: 'sakib khan', 
    id: 121, 
    address: 'movie cinema',
    isSingle: true,  // object er kono property man ekta array o hote pare .abar object er property ekta object o hote pare. ooject er property man loop hote pare na tobe object er modhe loop use kora jai
    friends: ['Apu', 'Raaz', 'Salman', 'Amir'],
    movies: [{name: 'no.1', year: 2015}, {name: 'king khan', year: 2018}], // object er property man array hote pare abar se array er modhe object o thakte pare
    act: function(){  // object er modhe ekta function o hote pare
        console.log('acting like Sakib Khan')
    },
    
    car: {  // car ekta object
        brand: 'tesla',
        price : 5000000,
        made: 2025,
        manufacturer: {
         name: 'tesla',
         ceo: 'Elon Mask',
         country: 'USA'
        }
    }
}
console.log(nayok.act);
nayok.act();