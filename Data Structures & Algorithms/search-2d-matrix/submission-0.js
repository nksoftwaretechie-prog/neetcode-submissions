class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let flatty = matrix.flat(Infinity).sort((a,b)=>a-b);
        
        return flatty.includes(target)
        
    }
}
