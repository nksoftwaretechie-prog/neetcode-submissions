class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) { 

        if(t.length > s.length){return ""}

        let need = new Map();
      

        for(let c of t){
            need = need.set(c,( need.get(c) || 0)+1);
        }

        let left = 0;
        let len = Infinity;
        let start = 0;
        let missing = t.length ;

        for(let right =0 ; right < s.length ;right++){
            let c = s[right];
            
            if(need.has(c)){
                if(need.get(c) > 0){
                   missing--;
                }
                need.set(c , (need.get(c)-1))
            }

            while(missing === 0){
                if(right - left +1 < len  ){
                    len = right-left+1;
                    start = left;
                }
                 let d = s[left];
                if(need.has(d)){
                   need.set(d, need.get(d) + 1)
                   if(need.get(d) > 0){missing++}
                }
             
             left++;
            }
        }
   
       return len === Infinity ? "":s.substring(start, start+len)

    }
}
