class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // "sorted" hints at binary search

        let left = 0;
        let right = nums.length - 1;

        while (left <= right) {
            const mid = Math.floor((right + left) / 2);

            console.log("mid", nums[mid]);

            // check mid first
            if (nums[mid] === target) {
                return mid;
            }

            if (nums[mid] > nums[right] && target <= nums[right]) {
                // want to find a smaller number than mid, but smaller numbers are on the right
                left = mid + 1;
            } else if (nums[mid] < nums[left] && target >= nums[left]) {
                // want to find a greater number than mid, but larger numbers are on the left
                right = mid - 1;
            } else if (target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return -1;
    }
}
