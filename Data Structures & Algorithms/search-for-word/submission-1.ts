class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board: string[][], word: string): boolean {
        // possible starting points are cells that contain the first character of the word
        const neighbors = [
            [1, 0],
            [-1, 0],
            [0, 1],
            [0, -1],
        ];

        const wordExists = (row: number, col: number, i: number): boolean => {
            if (i === word.length) {
                return true;
            }
            
            // out of bounds
            if (row >= board.length || row < 0 || col >= board[0].length || col < 0) {
                return false;
            }

            // characters don't match
            if (board[row][col] !== word[i]) {
                return false;
            }

            

            for (const vector of neighbors) {
                // if traversing this path results in finding the word, return true

                const originalChar = board[row][col];
                board[row][col] = "0";

                const found = wordExists(row + vector[0], col + vector[1], i + 1);

                board[row][col] = originalChar;

                if (found) {
                    return true;
                }
            }

            return false;
        };

        for (let row = 0; row < board.length; row++) {
            for (let col = 0; col < board[0].length; col++) {
                const found = wordExists(row, col, 0);
                if (found) return true;
            }
        }

        return false;
    }
}
