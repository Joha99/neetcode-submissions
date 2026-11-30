class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        const store: Record<number, number> = {};

        // returns the fewest coins needed to make remainder
        const minCoinsToRemainder = (remainder: number) => {
            if (remainder === 0) {
                return 0;
            }

            if (store[remainder] !== undefined) {
                return store[remainder];
            }

            let best = Infinity;

            for (let c = 0; c < coins.length; c++) {
                const currCoin = coins[c];

                if (currCoin <= remainder) {
                    const coinsToNewRemainder = minCoinsToRemainder(remainder - currCoin);
                    best = Math.min(best, 1 + coinsToNewRemainder);
                }
            }

            store[remainder] = best;
            return best; 
        };

        const res = minCoinsToRemainder(amount);
        return res === Infinity ? -1 : res;
    }
}
