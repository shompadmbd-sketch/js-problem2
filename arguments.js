// function add (num1, num2){
//     console.log(num1, num2);
// }
// add(12, 13); // call korlam

// function add (num1, num2){
//     console.log(num1, num2);
//     console.log(arguments); // eita shudhu function er modhe availavle function er bahire hobe na
//     // eita kintu array na array er moto kore dekhbe
        // array like object bole
// }
// add(12, 13, 89, 78); 

function add (num1, num2){
    console.log(num1, num2);
    console.log(arguments[3]); // array like object bole
}
    
add(12, 13, 89, 78); 