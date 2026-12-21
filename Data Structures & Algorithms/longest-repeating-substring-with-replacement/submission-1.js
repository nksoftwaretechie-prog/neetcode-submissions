class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        let count = {}; 
        let left = 0;
        let maxfreq = 0;
        let best = 0;

        for(let right = 0 ; right < s.length ;right++){
            count[s[right]] = (count[s[right]] || 0)+1;
            maxfreq = Math.max(maxfreq ,count[s[right]]);
            let calc = right - left + 1;

            while(calc - maxfreq > k ){
                count[s[left]]--;
                left++;
                calc--;
            }

            best = Math.max(best , calc)

        }

        return best 

    }
}
