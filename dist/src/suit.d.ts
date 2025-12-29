/**
 * A enum-like representation of suit in playing cards.
 *
 * @example
 * ```ts
 * Suit.Spade;    // => spade of playing cards
 * Suit.Diamond;  // => diamond of playing cards
 * ```
 */
export declare class Suit {
    static Spade: Suit;
    static Heart: Suit;
    static Diamond: Suit;
    static Club: Suit;
    /**
     * Parses a char (= 1-charactor-length string) into a Suit.
     *
     * @example
     * ```ts
     * Suit.parse("s") === "s";
     * Suit.parse("h") === "h";
     * Suit.parse("d") === "d";
     * Suit.parse("c") === "c";
     * ```
     *
     * Only `"s"`, `"h"`, `"d"`, or `"c"` is acceptable.
     *
     * @example
     * ```ts
     * Suit.parse("S");  // => Error: "S" is not a valid string value for Suit.parse().
     * ```
     */
    static parse(char: string): Suit;
    private constructor();
    private readonly index;
    /**
     * Compares two ranks in index order and returns integer compatible with [`Array#sort()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort).
     *
     * It results in the ordinal order that how it should usually be in poker.
     *
     * @example
     * ```
     * Suit.Spade.compare(Suit.Heart);   // => negative integer
     * Suit.Club.compare(Suit.Diamond);  // => positive integer
     * Suit.Heart.compare(Suit.Heart);   // => 0
     * ```
     */
    compare(other: Suit): number;
    /**
     * Returns a char for the Suit. The returning string is compatible for `Suit.parse()`.
     *
     * @example
     * ```ts
     * Suit.Spade.format() === "s";
     * Suit.Diamond.format() === "d";
     * ```
     */
    format(): string;
}
//# sourceMappingURL=suit.d.ts.map