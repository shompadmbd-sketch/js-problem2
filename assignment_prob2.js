


// function validOtp(otp) {

//     // otp string kina check
//     if (typeof otp !== "string") {
//         return "Invalid";
//     }

//     // otp "ph-" diye start korte hobe
//     // total length 8 hote hobe
//     if (otp.startsWith("ph-") && otp.length === 8) {
//         return true;
//     }

//     return false;
// }

function validOtp(otp) {
     if (typeof otp !== "string") {
        return "Invalid";
    }

    if (otp.startsWith("ph-") && otp.length === 8) {
        return true;
    }

    return false;
          
}


console.log(validOtp("ph-10985"));
console.log(validOtp("ph-1234"));
console.log(validOtp("abc-12345"));
console.log(validOtp(["ph-10985"]));
console.log(validOtp(12345678));

