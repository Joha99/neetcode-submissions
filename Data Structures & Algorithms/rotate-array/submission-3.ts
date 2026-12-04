class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {void} Do not return anything, modify nums in-place instead.
     */
    rotate(nums: number[], k: number): void {
        const reverse = (from: number, to: number) => {
            let a = from;
            let b = to;

            while (a < b) {
                [nums[a], nums[b]] = [nums[b], nums[a]];
                a++;
                b--;
            }
        };

        reverse(0, nums.length - 1); // puts two "groups" in the correct order

        const groupDividerIndex = k % nums.length;
        reverse(0, groupDividerIndex - 1); // reverses the items in the first group
        reverse(groupDividerIndex, nums.length - 1); // reverses the items in the second group
    }
}
