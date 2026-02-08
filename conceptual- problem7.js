function textStats(text) {
  let charCount = 0;
  let vowelCount = 0;
  let consonantCount = 0;
  const vowels = "aeiouAEIOU";

  let trimmedText = text.trim(); 
  let wordCount = 0;

  if (trimmedText.length > 0) {

    let wordsArray = trimmedText.split(" "); 
    wordCount = wordsArray.length;
  } else {
    wordCount = 0;
  }

  
  for (let char of text) {
    if (char !== " ") { 
      charCount++;

      if ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')) {
        if (vowels.includes(char)) {
          vowelCount++;
        } else {
          consonantCount++;
        }
      }
    }
  }

  return {
    characters: charCount,
    words: wordCount,
    vowels: vowelCount,
    consonants: consonantCount
  };
}

// Test case 1
const result1 = textStats("JavaScript is fun to learn");
console.log(result1);
//Test case 2
const result2 = textStats( " I am OK ")
  console.log(result2)
