
class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const userMap = new Map([
            ['{', '}'],
            ['[', ']'],
            ['(', ')']
        ]);

        let arr = [];

        for (let i = 0; i < s.length; i++) {

            if (userMap.has(s[i])) {
                arr.push(userMap.get(s[i]));

            } else {
                if (arr.length === 0) {
                    return false;
                }

                let pop = arr.pop();

                if (pop !== s[i]) {
                    return false;
                }
            }
        }

        return arr.length === 0;

        
    }
}
