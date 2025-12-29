/**
 * A enum-like representation of rank in playing cards.
 *
 * @example
 * ```ts
 * Rank.Ace;    // => A of playing cards
 * Rank.Deuce;  // => 2 of playing cards
 * ```
 */
export declare class Rank {
    static Ace: Rank;
    static Deuce: Rank;
    static Trey: Rank;
    static Four: Rank;
    static Five: Rank;
    static Six: Rank;
    static Seven: Rank;
    static Eight: Rank;
    static Nine: Rank;
    static Ten: Rank;
    static Jack: Rank;
    static Queen: Rank;
    static King: Rank;
    /**
     * Parses a char (= 1-charactor-length string) into a Rank.
     *
     * @example
     * ```ts
     * Rank.parse("A") === Rank.Ace;
     * Rank.parse("T") === Rank.Ten;
     * Rank.parse("5") === Rank.Five;
     * ```
     *
     * Only `"A"`, `"K"`, `"Q"`, `"J"`, `"T"`, `"9"`, `"8"`, `"7"`, `"6"`, `"5"`, `"4"`, `"3"` or `"2"` is acceptable.
     *
     * @example
     * ```ts
     * Rank.parse("a");  // => Error: "a" is not a valid string value for Rank.parse().
     * ```
     *
     * For consistency reason, it needs to be a string even for number-based ranks (e.g. `"4"`).
     *
     * @example
     * ```ts
     * Rank.parse("4") === Rank.Four;
     * Rank.parse(4);  // Error: 4 is not a valid string value for Rank.parse().
     * ```
     */
    static parse(char: string): Rank;
    private constructor();
    private readonly index;
    private get powerIndex();
    /**
     * Compares two ranks in power order and returns integer compatible with [`Array#sort()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort).
     *
     * @example
     * ```
     * Rank.Ace.compare(Rank.King);   // => negative integer
     * Rank.King.compare(Rank.Ace);   // => positive integer
     * Rank.Ace.compare(Rank.Ace);    // => 0
     * Rank.Ace.compare(Rank.Deuce);  // => positive integer
     * ```
     */
    compare(other: Rank): number;
    /**
     * Returns a char for the Rank. The returning string is compatible for `Rank.parse()`.
     *
     * @example
     * ```ts
     * Rank.Ace.format() === "A";
     * Rank.Ten.format() === "T";
     * Rank.Five.format() === "5";
     * ```
     */
    format(): string;
}
//# sourceMappingURL=rank.d.ts.map