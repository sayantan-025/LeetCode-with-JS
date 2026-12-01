/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    if(height.length === 0) return 0;
    
    let left = 0;
    let right = height.length - 1;
    let maxLeft = height[left];
    let maxRight = height[right];

    let ans = 0;

    while(left < right){
        if(maxLeft < maxRight){
            left++;
            maxLeft = Math.max(maxLeft,height[left]);
            ans += maxLeft - height[left];
        }else{
            right--;
            maxRight = Math.max(maxRight,height[right]);
            ans+= maxRight - height[right];
        }
    }
    return ans;
};