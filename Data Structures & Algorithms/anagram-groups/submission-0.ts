class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const result = new Map<string, string[]>();

        for(const str of strs){
            const orderArray = new Array(26).fill(0)
            for(let i=0; i < str.length; i++){
                orderArray[str.charCodeAt(i) - 97]++;
            }
            const key = orderArray.join('#');
            const bucket = result.get(key)
            if(bucket !== undefined){
                bucket.push(str);
            }else{
                result.set(key, [str])
            }
        }
        return Array.from(result.values())
    }
}
