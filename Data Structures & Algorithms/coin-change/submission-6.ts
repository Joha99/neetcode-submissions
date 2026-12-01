class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        // start at 0, try taking every possible coin at every amount up to target

        const dp: Record<number, number> = { 0: 0 };

        for (let a = 1; a <= amount; a++) {
            // to get to "a", it's one more than number of coins needed to reach a - coin
            if (dp[a] === undefined) {
                dp[a] = Infinity;
            }

            for (const coin of coins) {
                if (a - coin >= 0) {
                    dp[a] = Math.min(dp[a], dp[a - coin] + 1);
                }
            }
        }

        console.log("dp", dp);
        return dp[amount] === Infinity ? -1 : dp[amount];
    }
}
