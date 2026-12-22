class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let len = s1.length;
        let data1 = s1.split("").sort().join("");
         
         for(let i = 0 ;i<s2.length;i++){
            let data = s2.substring(i,len);
            let data2 = data.split("").sort().join("");

            if(data1 === data2){
                return true;
            }

            len +=1;

             
         }
      
     return false;

    }
}
