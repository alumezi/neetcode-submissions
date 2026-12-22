class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const memory = new Map<number, number>();

        for(let i = 0; i < nums.length; i++){
            const difference = target - nums[i]

            const inMemoryDiff = memory.get(difference);
            if(inMemoryDiff !== undefined){
                return [inMemoryDiff, i]
            }
            memory.set(nums[i], i)
        }
        return []
    }
}