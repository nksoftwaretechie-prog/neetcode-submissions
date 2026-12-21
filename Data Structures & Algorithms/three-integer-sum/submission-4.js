class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
   threeSum(nums) {
        let arr = [];
        let seen = new Set();

        nums.sort((a, b) => a - b);

        for (let i = 0; i < nums.length; i++) {

            let left = i + 1;
            let right = nums.length - 1;

            while (left < right) {

                let sum = nums[i] + nums[left] + nums[right];

                if (sum === 0) {
 
  
                     let triplets = [nums[i], nums[left], nums[right]].sort((a,b)=>a-b);
                     let key = triplets.join(",");

                     if(!seen.has(key)){
                        seen.add(key);
                        arr.push(triplets)
                     }

          

                    left++;
                    right--;

                } else if (sum < 0) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return arr;
    }
}
