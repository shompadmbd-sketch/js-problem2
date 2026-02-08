function analyzeText(str) {
    
    if (typeof str !== 'string' || str.trim().length === 0) {
        return "Invalid";
    }

    
    let words = str.split(" ");

    
    let longestWord = "";
    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }

    
    let tokenCount = str.split(" ").join("").length;

    return {
        longwords: longestWord,  
        token: tokenCount        
    };
}

console.log(analyzeText("I am a little honest person"));
console.log(analyzeText("Keep coding keep shining"));
console.log(analyzeText(12345));
console.log(analyzeText(" "));