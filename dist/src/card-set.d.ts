import { Card } from "./card";
/**
 * Immutable and performant set of Card(s).
 */
export declare class CardSet implements Iterable<Card> {
    /**
     * An empty CardSet.
     */
    static empty(): CardSet;
    /**
     * A CardSet that has all the cards.
     */
    static full(): CardSet;
    /**
     * Creates a CardSet from Cards.
     *
     * @example
     * ```ts
     * const cardSet = CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.King, Rank.Club),
     *   new Card(Rank.Queen, Rank.Queen),
     *   new Card(Rank.Jack, Rank.Diamond),
     * ]);
     * ```
     */
    static from(cards: Iterable<Card>): CardSet;
    /**
     * Parses a string into CardSet.
     *
     * @example
     * ```ts
     * CardSetUtils.parse("AsQhJdKc") === CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.King, Rank.Club),
     *   new Card(Rank.Queen, Rank.Queen),
     *   new Card(Rank.Jack, Rank.Diamond),
     * ]);  // => true
     *
     * CardSetUtils.parse("") === CardSetUtils.empty;  // => true
     * ```
     */
    static parse(expression: string): CardSet;
    constructor(intValue: number);
    readonly intValue: number;
    private memoizedSize;
    /**
     * Returns number of cards in a CardSet.
     *
     * @example
     * ```ts
     * const cardSet = CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.King, Rank.Club),
     *   new Card(Rank.Queen, Rank.Queen),
     *   new Card(Rank.Jack, Rank.Diamond),
     * ]);
     *
     * cardSet.size;             // => 4
     * CardSetUtils.empty.size;  // => 0
     * CardSetUtils.full.size;   // => 52
     * ```
     */
    get size(): number;
    /**
     * Returns whether a CardSet contains a Card or all the Card in another CardSet.
     *
     * @example
     * ```ts
     * const cardSet = CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.King, Suit.Club),
     *   new Card(Rank.Queen, Suit.Heart),
     *   new Card(Rank.Jack, Suit.Diamond),
     * ]);
     *
     * cardSet.has(CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.Queen, Suit.Heart),
     * ]));  // => true
     *
     * cardSet.has(CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.Ace, Suit.Heart),
     * ]));  // => false
     *
     * cardSet.has(new Card(Rank.Ace, Suit.Spade));  // => true
     *
     * cardSet.has(CardSet.empty());  // => true
     * ```
     */
    has(other: Card | CardSet): boolean;
    /**
     * Returns Card at the index.
     *
     * @example
     * ```ts
     * const cardSet = CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.King, Suit.Club),
     *   new Card(Rank.Queen, Suit.Heart),
     *   new Card(Rank.Jack, Suit.Diamond),
     * ]);
     *
     * cardSet.at(2);  // => Card<Jd>
     * ```
     */
    at(index: number): Card | null;
    /**
     * Returns an union of CardSet(s).
     *
     * @example
     * ```ts
     * CardSetUtils.union(
     *   CardSet.from([
     *     new Card(Rank.Ace, Suit.Spade),
     *     new Card(Rank.Queen, Rank.Queen),
     *   ]),
     *   CardSet.from([
     *     new Card(Rank.King, Rank.Club),
     *     new Card(Rank.Jack, Rank.Diamond),
     *   ]),
     * ) === CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.King, Rank.Club),
     *   new Card(Rank.Queen, Rank.Queen),
     *   new Card(Rank.Jack, Rank.Diamond),
     * ]);
     * ```
     */
    added(other: Card | CardSet): CardSet;
    /**
     * Returns a difference (=relative complement) of CardSet(s).
     *
     * @example
     * ```ts
     * CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.Queen, Rank.Queen),
     * ]).union(
     *   CardSet.from([
     *     new Card(Rank.King, Rank.Club),
     *     new Card(Rank.Jack, Rank.Diamond),
     *   ]),
     * ).equals(
     *   CardSet.from([
     *     new Card(Rank.Ace, Suit.Spade),
     *     new Card(Rank.King, Rank.Club),
     *     new Card(Rank.Queen, Rank.Queen),
     *     new Card(Rank.Jack, Rank.Diamond),
     *   ])
     * );  // => true
     * ```
     */
    removed(other: Card | CardSet): CardSet;
    /**
     * Stringifies a CardSet.
     *
     * @example
     * ```ts
     * CardSet.from([
     *   new Card(Rank.Ace, Suit.Spade),
     *   new Card(Rank.Queen, Rank.Queen),
     *   new Card(Rank.Jack, Rank.Diamond),
     *   new Card(Rank.King, Rank.Club),
     * ]).format() === "AsQhJdKc";
     * ```
     */
    format(): string;
    [Symbol.iterator](): Iterator<Card>;
}
//# sourceMappingURL=card-set.d.ts.map