class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false;

        const hashTable = new Map<string, number>();
        for(let i = 0; i < s.length; i++){
            hashTable.set(s[i], (hashTable.get(s[i]) || 0) + 1)
        }

        for (let i = 0; i < t.length; i++) {
            hashTable.set(t[i], (hashTable.get(t[i]) || 0) - 1)
        }

        for(const count of hashTable.values()){
            if(count !== 0){
                return false
            }
        }
        return true
    }
}
