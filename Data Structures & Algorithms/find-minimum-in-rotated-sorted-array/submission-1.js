class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        // let sortData = nums.sort((a,b)=>a-b);
        let left = 0; 
        let right = nums.length-1;
       
        while(left < right){
            let mid = Math.floor((left+right)/2);

            if(nums[mid] > nums[right]){
                
                left = mid+1;
            }else{
                right =mid;
            }

        }
        return nums[left]
        // return sortData[0]
    }
}
