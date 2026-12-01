class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encoded = ""; // '' === empty array

        for (let s = 0; s < strs.length; s++) {
            const str = strs[s];
            const len = str.length;

            encoded += len + "#";

            for (let c = 0; c < str.length; c++) {
                encoded += str.charCodeAt(c);

                if (c !== str.length - 1) {
                    encoded += ":";
                }
            }

            if (s !== strs.length - 1) {
                encoded += ",";
            }
        }

        console.log("encoded", encoded);
        return encoded;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str: string): string[] {
        if (str === "") return [];

        const decoded = str.split(",");

        for (let c = 0; c < decoded.length; c++) {
            const hashIndex = decoded[c].indexOf("#");
            const len = Number(decoded[c].substring(0, hashIndex));
            const encodedStr = decoded[c].substring(hashIndex + 1);

            if (len === 0) {
                decoded[c] = "";
                continue;
            }

            const codes = encodedStr.split(":");
            let decodedStr = "";

            for (const code of codes) {
                const decodedChar = String.fromCharCode(Number(code));
                decodedStr += decodedChar;
            }

            decoded[c] = decodedStr;
        }

        console.log("decoded", decoded);
        return decoded;
    }
}
