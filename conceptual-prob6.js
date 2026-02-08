// Problem 6: Phonebook Prefix Search
// Function name: searchByPrefix(phonebook, prefix)
// Statement:
//  Return an array of names that start with the given prefix.
// Test case 1
// Input:
// phonebook = { rahim: "0181", karim: "0172", rafi: "0193" };
// prefix = "ra";

// Output:
// ["rahim", "rafi"]

// Test case 2
// Input:
// phonebook = { mina: "013", mim: "014", rina: "015" };
// prefix = "mi";

// Output:
// ["mina", "mim"]

function searchByPrefix(phonebook, prefix){
    const result = [];
    for(let name in phonebook){
        if(name.startsWith(prefix)){
            result.push(name);
        }
    }
    return result;
}
//Test case1:
const phonebook1 = { rahim: "0181", karim: "0172", rafi: "0193" };
console.log(searchByPrefix(phonebook1, "ra"));
// Test case2:
const phonebook2 = { mina: "013", mim: "014", rina: "015" };
console.log(searchByPrefix(phonebook2, "mi"));

