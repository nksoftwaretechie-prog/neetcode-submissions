class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let min_price = prices[0];
        let max_price = 0;
        for(let price of prices){
             if(min_price > price){
                min_price = price;
             }else{
            max_price = Math.max(max_price , price - min_price)
             }
      
        }
        return max_price
    }
}
