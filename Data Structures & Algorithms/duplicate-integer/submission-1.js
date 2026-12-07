class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let setNum = new Set(nums);

        let arrlen = nums.length;
        let setlen = setNum.size;

        if(arrlen === setlen){
            return false
        }
        return true
    }
}
