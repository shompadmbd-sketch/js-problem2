const prices = [20000, 116000, 50000, 100000, 12000, 30000, 350000];
function getmin(numbers){
    let min = numbers[0];
    for(const num of numbers){
        if (num < min){
            min = num;
        }
       
    }
    return min;
}

const cheap = getmin(prices);
console.log('cheaapest one is:', cheap);

