class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let sortData = nums.sort((a,b)=>a-b);
        // let left = 0; 
        // let right = sortData.length-1;
        // let min = 0;

       
        // while(left <= right){
        //     let mid = Math.floor((left/right)/2);

        // }
        return sortData[0]
    }
}
