class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        const output: number[] = new Array(...nums);

        let zerosCount = 0;
        let product = 1;

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                zerosCount++;
            } else {
                product *= nums[i];
            }
        }

        for (let i = 0; i < nums.length; i++) {
            if (nums[i] === 0) {
                if (zerosCount > 1) {
                    // there are other zeros outside of curr num
                    output[i] = 0;
                } else {
                    // curr num is the only zero
                    output[i] = product;
                }
            } else if (zerosCount > 0) {
                // zeros exist, but curr num !== zero
                output[i] = 0;
            } else {
                // no zeros
                output[i] = product / output[i];
            }
        }

        return output; 
    }
}
