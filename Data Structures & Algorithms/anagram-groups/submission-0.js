class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
          let mapData = new Map();

        for(let char of strs){

            let key = char.split("").sort().join("");

            if(mapData.has(key)){
                mapData.get(key).push(char)
            }else{
                mapData.set(key,[char])
            }
        
         }
   return Array.from(mapData.values())

    }
}
