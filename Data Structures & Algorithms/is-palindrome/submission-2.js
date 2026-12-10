class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
     
        // let d1 = s.toLowerCase().replaceAll(/[^a-z0-9]/g,"");
        // let d2 =d1.split("").reverse().join("");

        // console.log(d1,d2)

        // if(d1 === d2){
        //     return true;
        // }
        // return false
        
        let low = s.toLowerCase().match(/[a-z0-9]/g);

        if(!low) return true;

        let pointer1 =0 ;
        let pointer2 =low.length-1;

        while(pointer1 < pointer2){

          if(low[pointer1] !== low[pointer2]){
            return false
          }else{
            pointer1++;
            pointer2--;
          }

        }


return true;


    }
}
