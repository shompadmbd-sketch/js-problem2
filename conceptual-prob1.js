// function wordFrequency(sentence) {
//   let words = sentence.split(" ");
//   console.log(words);
// let wordsCount = {};

//   console.log(words);
//  for (let word of words) {
//     let wordLowerCase = word.toLowerCase();
//    console.log(wordLowerCase);

//       if (wordsCount.hasOwnProperty(wordLowerCase)) {
//          wordsCount[word] = wordsCount[word] + 1;
//         wordsCount[word] += 1;
//          wordsCount[wordLowerCase]++;
//      } else {
//        wordsCount[wordLowerCase] = 1;
//     }

//  }
//     return wordsCount;
// }

// let output = wordFrequency("I love JS and I love coding and JS is fun Fun fUn");
// console.log(output);

function wordFrequency(sentence) {
//   // Rule: Ignore extra spaces - trim() diye shuru/shesher space bad dibo
// //   // split(/\s+/) diye majhkane jotoi space thakuk, shudhu word gulo nibo
   let words = sentence.trim().split(' ');
  
  let wordsCount = {};

   for (let word of words) {
   // Rule: Ignore case differences
     let wordLowerCase = word.toLowerCase();

    // Mentor-er logic: hasOwnProperty check
     if (wordsCount.hasOwnProperty(wordLowerCase)) {
       wordsCount[wordLowerCase]++;
   } else {
    wordsCount[wordLowerCase] = 1;
     }
  }
  // Result return korte hobe jate 'output' variable-e data thake
  return wordsCount;
}
  let output = wordFrequency(" I love JS and I love coding and JS is fun Fun fUn ");
//  console.log(output);



// function wordFrequency(sentence) {
//    let words = sentence.split(" ");
//   console.log(words);
//   let wordsCount = {};

// //   //   console.log(words);
//    for (let word of words) {
//      let wordLowerCase = word.toLowerCase();
//      console.log(wordLowerCase);

//        if (wordsCount.hasOwnProperty(wordLowerCase)) {
//         //   wordsCount[word] = wordsCount[word] + 1;
// //         //   wordsCount[word] += 1;
// //         wordsCount[wordLowerCase]++;
// //       } else {
// //         wordsCount[wordLowerCase] = 1;
// //       }

// //   }
// //    return wordsCount;
// // }

// // let output = wordFrequency("I love JS and I love coding and JS is fun");
// // console.log(output);


// function wordFrequency (sentence) {
//     //console.log(sentence);
//     //let words = sentence.toLowerCase().split(' '); // jodi sentence e spaces na thake and split() method string ke array te rupantor kore dei.
//     let words = sentence.trim().toLowerCase().split(' '); // jodi sentence e spaces thake then use trim(), sentence er age & pore space remove kore and split() method string ke array te rupantor kore dei.
//     //console.log(words);
//     let wordCount = {}; // empty object

//     for (const word of words) { // for of loop, ek ek kore protita word dorchi
//         console.log(word);
//         if(wordCount[word]) { // // wordcount jodi word thaka tahole wordconunt barbe.
//             wordCount[word]++;
//         }else { // jodi na thake tohole new kore add korbe.
//             wordCount[word] = 1;
//         }
//     }
//     return wordCount;
// }
// let sentence = ' I love JS and I love coding and JS is fun Fun fUn ';
// const wordCount = wordFrequency(sentence);




function wordFrequency (sentence) {
   //console.log(sentence);
let words = sentence.toLowerCase().split(' '); // jodi sentence e spaces na thake and split() method string ke array te rupantor kore dei.
//     let words = sentence.trim().toLowerCase().split(' '); // jodi sentence e spaces thake then use trim(), sentence er age & pore space remove kore and split() method string ke array te rupantor kore dei.
//     //console.log(words);
   let wordCount = {}; // empty object

   for (const word of words) { // for of loop, ek ek kore protita word dorchi
         console.log(word);
        if(wordCount[word]) { // // wordcount jodi word thaka tahole wordconunt barbe.
            wordCount[word]++;
        }else { // jodi na thake tohole new kore add korbe.
             wordCount[word] = 1;
         }
     }
     return wordCount;
}
 let sentence = 'I love JS and I love coding and JS is fun Fun fUn';
 const wordCount = wordFrequency(sentence);
console.log(wordCount);