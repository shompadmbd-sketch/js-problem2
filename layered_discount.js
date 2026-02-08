/**
 * first100 ---> 100
 * 101To200 ---> 90
 * above200 ---> 70
*/


function layeredDiscountdTotal (quantity){
    // quantity change hocce na 
    // eigulo man kintu change hocce na tai parameter dite hocce na 
    // tai decleartion function modhe korchi
    const first100Price = 100;
    const secouned100Price = 90; 
    const above200Price = 70;

    if (quantity <= 100){
        // quantity jodi 100 er ceye  kom ba soman hoi
        const total = quantity * first100Price;
        return total;
    }
     else if (quantity <= 200){
        const first100PriceTotal = 100 * first100Price;
        const remainingQuantity = quantity - 100; // remaining er jonno -100
        const remainingTotal = remainingQuantity * secouned100Price;  // 100 er beshi hisab
        const total = first100PriceTotal + remainingTotal;
        return total;

     }
     else{
        const first100PriceTotal = 100 * first100Price;
        const secouned100Total = 100 * secouned100Price;
        const remainingQuantity = quantity - 200 // 200 er opoerer product er jonno
        const remainingTotal = remainingQuantity * above200Price;
        const total = first100PriceTotal + secouned100Total + remainingTotal
        return total;
     }

}
const myBill = layeredDiscountdTotal ( 250);
console.log(myBill);