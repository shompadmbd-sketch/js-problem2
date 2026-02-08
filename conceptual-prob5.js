// Problem 5: Remove Duplicates From Array
// Function name: removeDuplicates(arr)
// Statement:
//  Return a new array where duplicate values are removed, keeping the original order.
// Test case 1
// Input:
//  [5, 3, 5, 2, 3, 9, 2, 7]
// Output:
// [5, 3, 2, 9, 7]

// Test case 2
// Input:
//  [1, 1, 1, 1]
// Output:
// [1]

function noDuplicate(array){
    const unique = [];
    for(const item of array){
    if (unique.includes(item)=== false){
        unique.push(item);
    }
    }
    return unique;
}
//Test case1:
const newArray = [5, 3, 5, 2, 3, 9, 2, 7];
const uniqueArray = noDuplicate(newArray);
    console.log(uniqueArray);
   //text case2:
   const newArray2 = [1, 1, 1, 1];
   const uniqueArray2 = noDuplicate(newArray2);
    console.log(uniqueArray2);


