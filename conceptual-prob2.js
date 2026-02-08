// Problem 2: Student Marks Analyzer
// Function name: analyzeMarks(marksObj)
// Statement:
//  Return total marks, average marks, highest scoring subject, and lowest scoring subject.
// Test case 1
// Input: { math: 78, english: 65, physics: 88, bangla: 55 }

// Output: { total: 286, average: 71.5, highest: "physics", lowest: "bangla" }

// Test case 2
// Input: { ict: 90, biology: 90, chemistry: 70 }
// Output: { total: 250, average: 83.33, highest: "ict", lowest: "chemistry" }



//  function analyzeMarks(marksObj) {
//    console.log(marksObj);

//  let total = 0;

//   let highestMark = -Infinity;
//  let lowestMark = Infinity;

//   let highestSubject = null;
//    let lowestSubject = null;

//   for (let subject in marksObj) {
//    //subject = biology
//     // console.log(key, "-> ", value);
//    let mark = marksObj[subject];
// //     // total += mark;
//     total = total + mark;

//     if (mark > highestMark) {
//      highestMark = mark;
//      highestSubject = subject;
//    }

//     if (mark < lowestMark) {
//       lowestMark = mark;
//       lowestSubject = subject;
//     }
//    }

//  console.log("highestMark -> ", highestMark);
//   console.log("lowestMark -> ", lowestMark);
//    console.log("highest subject -> ", highestSubject);
//   console.log("lowest subject -> ", lowestSubject);

//   let average = total / Object.keys(marksObj).length;
//   console.log("Total -> ", total);
//  console.log("average -> ", average);

//    return {
//     total,
//     average,
//     highestSubject,
//    lowestSubject,
//    };
// }

// let output = analyzeMarks({
//   math: 78,
//   english: 65,
//   physics: 88,
//    bangla: 55,
//   biology: 99,
//  });
//  console.log(output);

// function analyzeMarks(marksObj) {
//   let total = 0;
//   let highestMark = -Infinity;
//   let lowestMark = Infinity;
//   let highestSubject = null;
//   let lowestSubject = null;

//   // অবজেক্টের সব বিষয়ের নাম (keys) বের করে নেওয়া
//   const subjects = Object.keys(marksObj);
  
//   // যদি কোনো মার্কস না থাকে (খালি অবজেক্ট), তবে সেফটি চেক
//   if (subjects.length === 0) return null;

//   for (let subject in marksObj) {
//     let mark = marksObj[subject];
    
//     // মোট নম্বর যোগ করা
//     total += mark;

//     // সর্বোচ্চ নম্বর ও বিষয় খুঁজে বের করা
//     if (mark > highestMark) {
//       highestMark = mark;
//       highestSubject = subject;
//     }

//     // সর্বনিম্ন নম্বর ও বিষয় খুঁজে বের করা
//     if (mark < lowestMark) {
//       lowestMark = mark;
//       lowestSubject = subject;
//     }
//   }

//   // গড় বের করা (Total divided by subject count)
//   let average = total / subjects.length;

//   // আউটপুট অবজেক্ট (প্রশ্নের নাম অনুযায়ী সাজানো)
//   return {
//     total: total,
//     average, // দশমিকের পর ২ ঘর ফিক্স করা
//     highest: highestSubject, // 'highestSubject' কে 'highest' করা হয়েছে
//     lowest: lowestSubject    // 'lowestSubject' কে 'lowest' করা হয়েছে
//   };
// }

// // টেস্ট করা (Test Case 1)
// console.log(analyzeMarks({ math: 78, english: 65, physics: 88, bangla: 55 })); 
// // রেজাল্ট: { total: 286, average: 71.5, highest: 'physics', lowest: 'bangla' }

// // টেস্ট করা (Test Case 2)
// console.log(analyzeMarks({ ict: 90, biology: 90, chemistry: 70 })); 
// // রেজাল্ট: { total: 250, average: 83.33, highest: 'ict', lowest: 'chemistry' }



function analyzeMarks(marksObj) {
  let total = 0;
  let highestMark = -Infinity;
  let lowestMark = Infinity;
  let highestSubject =  null;
  let lowestSubject = null;

  // অবজেক্টের সব বিষয়ের নাম (keys) বের করে নেওয়া
  const subjects = Object.keys(marksObj);
  
  // যদি কোনো মার্কস না থাকে (খালি অবজেক্ট), তবে সেফটি চেক
  if (subjects.length === 0) return null;

  for (let subject in marksObj) {
    let mark = marksObj[subject];
    
    // মোট নম্বর যোগ করা
    total += mark;

    // সর্বোচ্চ নম্বর ও বিষয় খুঁজে বের করা
    if (mark > highestMark) {
      highestMark = mark;
      highestSubject = subject;
    }

    // সর্বনিম্ন নম্বর ও বিষয় খুঁজে বের করা
    if (mark < lowestMark) {
      lowestMark = mark;
      lowestSubject = subject;
    }
  }

  // গড় বের করা (Total divided by subject count)
  let average = total / subjects.length;

  // আউটপুট অবজেক্ট (প্রশ্নের নাম অনুযায়ী সাজানো)
  return {
    total: total,
    average: parseFloat(average.toFixed(2)), // দশমিকের পর ২ ঘর ফিক্স করা
    highest: highestSubject, // 'highestSubject' কে 'highest' করা হয়েছে
    lowest: lowestSubject    // 'lowestSubject' কে 'lowest' করা হয়েছে
  };
}

// টেস্ট করা (Test Case 1)
console.log(analyzeMarks({ math: 78, english: 65, physics: 88, bangla: 55 })); 
// রেজাল্ট: { total: 286, average: 71.5, highest: 'physics', lowest: 'bangla' }

// টেস্ট করা (Test Case 2)
console.log(analyzeMarks({ ict: 90, biology: 90, chemistry: 70 })); 
// রেজাল্ট: { total: 250, average: 83.33, highest: 'ict', lowest: 'chemistry' }
