class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
       let long = 0 ;
       let left = 0;
        let set = new Set();
        for(let i = 0 ; i<s.length;i++){
            while(set.has(s[i])){
                 set.delete(s[left]);
                 left++;
            }

          set.add(s[i]);

           long = Math.max(long, set.size);

        }
        return long
    }
}
