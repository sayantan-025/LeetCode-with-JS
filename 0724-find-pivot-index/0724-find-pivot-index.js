/**
 * @param {number[]} nums
 * @return {number}
 */
/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function(nums) {
    let rightSum = 0;
    
    for(let i = 0; i < nums.length;i++){
        rightSum += nums[i];
    }
    
    let leftSum = 0;

    for(let j = 0; j <= nums.length; j++){
        rightSum -= nums[j];

        if(leftSum === rightSum){
            return j;
        }

        leftSum += nums[j];
    }

    return -1;
};