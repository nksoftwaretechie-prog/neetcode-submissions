class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        let result = [];
        let line = [];
       
       for(let i = 0;i<nums.length;i++){
          let current = nums[i];
           
           while(line.length && nums[line[line.length-1]] < current){
            line.pop();
           }

           line.push(i);

           let WS = i-k+1;

           if(line[0]<WS){
             line.shift();
           }

           if(WS >= 0){
              result.push(nums[line[0]])
           }



       }
         
         return result;

    }
}
