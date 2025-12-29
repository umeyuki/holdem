import { CardSet } from "./card-set";
/**
 * An immutable map class that represents a set of CardPair(s) and their existance probability.
 *
 * As HandRange is iterable of `[CardSet, number]`, you can use this in for loop.
 *
 * @example
 * ```ts
 * for (const [cardSet, probability] of HandRange.parse("88-66")) {
 *   // ...
 * }
 * ```
 */
export declare class HandRange implements Iterable<readonly [CardSet, number]> {
    /**
     * Returns an empty HandRange.
     *
     * @example
     * ```ts
     * const handRange = HandRange.empty();
     * ```
     */
    static empty(): HandRange;
    /**
     * Parses a string and returns a HandRange.
     *
     * The parameter string needs to be comma-separated parts. Each parts should be `<hand>:<probability>` where `<hand>` is the following specifiers and `<probability>` is float.
     *
     * - `AsKc` - specific pair of cards.
     * - `66` - all pocket pair combinations of six.
     * - `AKs` - all suited pair combinations of ace and king.
     * - `T9o` - all ofsuit pair combinations of ten and nine.
     * - `JJ-99` - all pocket combinations of `JJ`, `TT` and `99`.
     * - `86s-84s` - all suited combinations of `86s`, `85s` and `84s`.
     * - `AJo-A9o` - all ofsuite combinations of `AJo`, `ATo` and `A9o`.
     * - `JJ+` - equivalent to `AA-JJ`.
     * - `85s+` - equivalent to `87s-85s`.
     * - `AQo+` - equivalent to `AKo-AQo`.
     *
     * The probability can be omitted. `AsKs` works as same as `AsKs:1`.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("88-66:0.66,JJ+:0.5,44,AQs-A9s:0.2");
     * ```
     */
    static parse(expression: string): HandRange;
    /**
     * Returns a HandRange that contains all the given entries of CardSet and its existance probability.
     *
     * @example
     * ```ts
     * const handRange = HandRange.from([
     *   CardSet.parse("AsKs"),
     *   CardSet.parse("8h8d"),
     *   CardSet.parse("6s5s"),
     * ]);
     * ```
     */
    static from(entries: Iterable<readonly [CardSet, number]>): HandRange;
    private constructor();
    private readonly map;
    private memoizedRankPairs;
    /**
     * Number of entries in the HandRange.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("88-66");
     *
     * handRange.size;  // => 18
     * ```
     */
    get size(): number;
    /**
     * Returns probability for the given CardSet.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("88:1,77:0.5,66:0.25");
     * const probability = handRange.get(CardSet.parse("7s7d"));
     * ```
     */
    get(cardSet: CardSet): number | null;
    /**
     * Returns an union of the HandRange and the given one.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("88-66");
     * const ninesAdded = handRange.added(HandRange.parse("99"));
     * ```
     */
    added(other: HandRange): HandRange;
    /**
     * Returns a new HandRange that the given hand range removed.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("88-66");
     * const sevensRemoved = handRange.removed(HandRange.parse("77"));
     * ```
     */
    removed(other: HandRange): HandRange;
    /**
     * Returns a map of rank pair string and its probability. Map key is string representation of rank pair such as `AsKh`. Detatched card pairs are ignored.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("AKs:0.5");
     * const onlyRankPairs = handRange.onlyRankPairs();
     *
     * onlyRankPairs.entries();  // => Iterable of ["AsKs", 0.5], ["AhKh", 0.5], ...
     * ```
     */
    onlyRankPairs(): Map<string, number>;
    private detachedCardPairs;
    /**
     * Returns formatted string representation of the HandRange. Each card pairs will be merged and grouped into rank pairs.
     *
     * @example
     * ```ts
     * const handRange = HandRange.parse("AsKs:1,AhKh:1,AdKd:1,AcKc:1");
     *
     * handRange.format();  // => "AKs:1"
     * ```
     */
    format(): string;
    [Symbol.iterator](): Iterator<readonly [CardSet, number]>;
}
//# sourceMappingURL=hand-range.d.ts.map