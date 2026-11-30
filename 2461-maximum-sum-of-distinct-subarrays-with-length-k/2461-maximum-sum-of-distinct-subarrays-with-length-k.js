/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function(nums, k) {
    let map = new Map();
    let currSum = 0, maxSum = 0;

    for(let i = 0; i < nums.length; i++){
        currSum += nums[i];
        map.set(nums[i], (map.get(nums[i]) || 0) + 1);

        if(i >= k - 1){
            if(map.size === k){
                maxSum = Math.max(currSum, maxSum);
            }

            let left = nums[i - k + 1];

            currSum -= left;
            map.set(left,map.get(left) - 1);

            if(map.get(left) === 0){
                map.delete(left);
            }
        }
    }
    return maxSum;
};