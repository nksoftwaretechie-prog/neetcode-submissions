class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    sumCounts(nums) {
        let total = 0;
        for(let i = 0 ;i<nums.length ;i++){
            let seen = new Set();
            for(let j = i ;j < nums.length ;j++){
                
                seen.add(nums[j]);
                total +=seen.size*seen.size;
            }
        }
        return total
    }
}
