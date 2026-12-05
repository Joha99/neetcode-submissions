class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        // water level is as high as the shortest bar
        // bars closer together make the container smaller

        let res = 0;

        // start with the widest container possible
        let left = 0;
        let right = heights.length - 1;

        while (left < right) {
            const width = right - left;
            const shortestHeight = Math.min(heights[left], heights[right]);
            const volume = shortestHeight * width;
            res = Math.max(res, volume);

            // drop the shorter wall since it's the limitation
            // if both are equal, it doesn't matter which we drop bc moving either won't result in a better result
            if (heights[right] <= heights[left]) {
                right--;
            } else {
                left++;
            }
        }

        return res;
    }
}
