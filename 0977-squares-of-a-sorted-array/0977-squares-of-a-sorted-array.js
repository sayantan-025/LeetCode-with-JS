/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let res = [];
    let left = 0;
    let right = nums.length - 1;
    let pointer = right;

    while(left <= right){
        let leftSquare = nums[left] ** 2;
        let rightSquare = nums[right] ** 2;

        if(leftSquare < rightSquare){
            res[pointer] = rightSquare;
            right--;
        }else{
            res[pointer] = leftSquare;
            left++;
        }
        pointer--;
    }
    return res;
};