function newPrice(currentPrice , discount ) {
     if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }

    if (discount < 0 || discount > 100) {
        return "Invalid";
    }

    let discountedAmount = (currentPrice * discount) / 100;
    let finalPrice = currentPrice - discountedAmount;

    return finalPrice.toFixed(3);
        
}


function validOtp(otp) {
     if (typeof otp !== "string") {
        return "Invalid";
    }

    if (otp.startsWith("ph-") && otp.length === 8) {
        return true;
    }

    return false;
          
}
function finalScore(omr) {

    
    if (typeof omr !== "object") {
        return "Invalid";
    }

    if (omr === null) {
        return "Invalid";
    }

    if (Array.isArray(omr)) {
        return "Invalid";
    }

    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;

    if (typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number") {
        return "Invalid";
    }

    
    if (right + wrong + skip !== 100) {
        return "Invalid";
    }

    
    let score = right - (wrong * 0.5);

    return Math.round(score);
}

function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "Invalid";
    }

    let haCount = 0;
    let naCount = 0;

    for (let i = 0; i < array.length; i++) {
        let vote = array[i];

        if (vote === "ha") {
            haCount++;
        } else if (vote === "na") {
            naCount++;
        }
    }

    if (haCount > naCount) {
        return true;      
    } else if (haCount === naCount) {
        return "equal";   
    } else {
        return false;     
    }
}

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