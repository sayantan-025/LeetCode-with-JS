/**
 * @param {number} c
 * @return {boolean}
 */
var judgeSquareSum = function(c) {
    let left = 0;
    let right = Math.floor(Math.sqrt(c));

    while(left <= right){
        let check = left ** 2 + right ** 2;

        if(check === c){
            return true;
        }else if(check < c){
            left++;
        }else{
            right--;
        }
    }
    return false;
};