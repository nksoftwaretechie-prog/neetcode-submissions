class Solution {
    /**
     * @param {string[]} details
     * @return {number}
     */
    countSeniors(details) {
        let count = 0;
        for(let i = 0 ; i < details.length ; i++){
            let age = details[i].substring(11,13);
            console.log(age)
           if(age > 60){
            count++;
           }
        }
        return count
    }
}
