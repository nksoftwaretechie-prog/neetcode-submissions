class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
     
        let d1 = s.toLowerCase().replaceAll(/[^a-z0-9]/g,"");
        let d2 =d1.split("").reverse().join("");

        console.log(d1,d2)

        if(d1 === d2){
            return true;
        }
        return false
    }
}
