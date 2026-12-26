class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const buckets = new Map<number, number>()
        // 1. Find out how frequent each number is
        for (const num of nums){
            const frequency = buckets.get(num);
            if(frequency !== undefined){
                buckets.set(num, frequency + 1);
            }else{
                buckets.set(num, 1);
            }
        }

        console.log(buckets)

        // 2. return only k of the most frequent 
        const pairs = [...buckets]
        const highest = pairs.sort((a, b) => b[1] - a[1]).slice(0, k);
        return highest.map(pair => pair[0]);

    }
}
