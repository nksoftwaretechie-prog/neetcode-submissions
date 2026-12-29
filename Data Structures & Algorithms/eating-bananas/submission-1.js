class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {

        let left = 0 ;
        let right = Math.max(...piles);
        let answer = right;

        while(left <= right){
        let mid = Math.floor((left+right)/2)
          let hour = 0;
         for(let j = 0 ; j < piles.length ;j++){
           hour+=Math.ceil(piles[j]/mid)
         }

         if(hour <= h ){
            answer = mid;
            right =mid-1;

         }else{
            left =mid+1;
         }
              
        }

        return answer;

        // for(let i =1 ;i <= Math.max(...piles) ;i++){
        //        let hour = 0;
        //     for(let j =0 ; j < piles.length ; j++){
        //         let calData = Math.ceil(piles[j] / i);
        //          hour += calData;
        //     }
        //       if(hour <= h){
        //             return i
        //          }
        // }


    }
}
