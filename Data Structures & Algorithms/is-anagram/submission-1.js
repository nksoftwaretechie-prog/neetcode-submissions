class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;

        let mapData = new Map();

        for(let val of s){
            mapData.set(val , (mapData.get(val) || 0)+1);
        }

        for(let char of t ){
            if(!mapData.has(char) || mapData.get(char) <= 0){
                return false
            }

            mapData.set(char , mapData.get(char)-1);
        }

        return true

        
    }
}
