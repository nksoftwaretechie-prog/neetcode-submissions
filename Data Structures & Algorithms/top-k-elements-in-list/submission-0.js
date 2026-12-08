class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        let mapData = new Map();
    

        for(let char of nums){
            mapData.set(char,(mapData.get(char) || 0)+1);
        }

           let data = Array.from(mapData.entries());
         
          let  sortedData = data.sort((a,b) => b[1]-a[1]).slice(0,k);
      
          let result = sortedData.map(a => a[0]);
        return result

    }
}
