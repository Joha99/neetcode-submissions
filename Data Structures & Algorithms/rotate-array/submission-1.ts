class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums: number[], k: number): void {
        // brute force solution with O(n) extra space 
        const copy = new Array(nums.length); 
        const len = nums.length; 

        for (let i = 0; i < len; i++) {
            const newIndex = (i + k) % len; 
            copy[newIndex] = nums[i]; 
        }

        for (let j = 0; j < len; j++) {
            nums[j] = copy[j]
        }
    }
}
