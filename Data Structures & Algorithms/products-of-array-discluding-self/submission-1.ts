class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        // given some index i, output[i] = product of elements before i * product of elements after i

        const output = new Array(nums.length);

        let prevProduct = 1;

        // output = product of elements before each index
        for (let i = 0; i < nums.length; i++) {
            if (i === 0) {
                output[i] = 1;
                continue;
            }

            prevProduct *= nums[i - 1]; 
            output[i] = prevProduct;
        }

        prevProduct = 1;

        for (let j = nums.length - 1; j >= 0; j--) {
            // nothing comes after the last element, so output[i] is just product of elements before i
            if (j === nums.length - 1) {
                continue;
            }

            prevProduct *= nums[j + 1]; // product of numbers after index j
            output[j] *= prevProduct; // product of numbers before j * product of numbers after index j 
        }

        return output;
    }
}
