class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let flatty = matrix.flat(Infinity).sort((a,b)=>a-b);

         let left = 0;
         let right = flatty.length-1;

         while(left <= right){
              let mid = Math.floor((left+right)/2);
              if(flatty[mid]=== target){
                return true
              }

              if(flatty[mid] < target){
                 left = mid+1;
              }else{
                right =mid-1;
              }
         }
        
        return false
        
    }
}
