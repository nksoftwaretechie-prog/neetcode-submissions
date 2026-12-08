class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let result = "";
        for(let char of strs){
            result += char.length + "#" + char;
        }
        return result;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
         let res = [];
         let i = 0; 

         while(i < str.length){
            let j = i ; 
            console.log(j,i)
             
             while( str[j] !== "#"){
                j++;
             }

             let len = Number(str.substring(i,j));

             let word = str.substring(j+1 , j+1+len);

                   console.log(len,word)

             res.push(word);

             i =  j +1+len

         }
         return res
    }
}
