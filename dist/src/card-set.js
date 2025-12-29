"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CardSet = void 0;
const card_1 = require("./card");
const rank_1 = require("./rank");
const suit_1 = require("./suit");
/**
 * Immutable and performant set of Card(s).
 */
class CardSet {
    /**
     * An empty CardSet.
     */
    static empty() {
        return new CardSet(0);
    }
    /**
     * A CardSet that has all the cards.
     */
    static full() {
        return new CardSet(0b1111111111111111111111111111111111111111111111111111);
    }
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
    static from(cards) {
        let cardSet = CardSet.empty();
        for (const card of cards) {
            cardSet = cardSet.added(card);
        }
        return cardSet;
    }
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
    static parse(expression) {
        let cards = CardSet.empty();
        for (let i = 0; i < expression.length; i += 2) {
            try {
                cards = cards.added(card_1.Card.parse(expression.substring(i, i + 2)));
            }
            catch (error) {
                throw new Error(`\"${expression}\".substring(${i}, ${i + 2}) is not a valid CardString.`);
            }
        }
        return cards;
    }
    constructor(intValue) {
        this.intValue = intValue;
    }
    intValue;
    memoizedSize = null;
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
    get size() {
        if (this.memoizedSize === null) {
            let size = 0;
            for (const _ of this) {
                size += 1;
            }
            this.memoizedSize = size;
        }
        return this.memoizedSize;
    }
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
    has(other) {
        const otherInt = BigInt(other instanceof CardSet ? other.intValue : cardToInt(other));
        return ((BigInt(this.intValue) & otherInt) ^ otherInt) === 0n;
    }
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
    at(index) {
        let i = 0;
        for (const card of this) {
            if (i === index) {
                return card;
            }
            i += 1;
        }
        return null;
    }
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
    added(other) {
        const otherInt = BigInt(other instanceof CardSet ? other.intValue : cardToInt(other));
        return new CardSet(Number(BigInt(this.intValue) | otherInt));
    }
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
    removed(other) {
        const otherInt = BigInt(other instanceof CardSet ? other.intValue : cardToInt(other));
        return new CardSet(Number(BigInt(this.intValue) & ~BigInt(otherInt)));
    }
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
    format() {
        const _cards = [...this];
        _cards.sort((a, b) => a.compare(b));
        return _cards.map((c) => c.format()).join("");
    }
    *[Symbol.iterator]() {
        let v = BigInt(this.intValue);
        while (v > 0) {
            const cv = v & -v;
            yield intToCard(Number(cv));
            v = v & (v - 1n);
        }
    }
}
exports.CardSet = CardSet;
function intToCard(index) {
    let rank;
    switch (~~(Math.log2(index) / 4)) {
        case 0:
            rank = rank_1.Rank.Ace;
            break;
        case 1:
            rank = rank_1.Rank.King;
            break;
        case 2:
            rank = rank_1.Rank.Queen;
            break;
        case 3:
            rank = rank_1.Rank.Jack;
            break;
        case 4:
            rank = rank_1.Rank.Ten;
            break;
        case 5:
            rank = rank_1.Rank.Nine;
            break;
        case 6:
            rank = rank_1.Rank.Eight;
            break;
        case 7:
            rank = rank_1.Rank.Seven;
            break;
        case 8:
            rank = rank_1.Rank.Six;
            break;
        case 9:
            rank = rank_1.Rank.Five;
            break;
        case 10:
            rank = rank_1.Rank.Four;
            break;
        case 11:
            rank = rank_1.Rank.Trey;
            break;
        case 12:
            rank = rank_1.Rank.Deuce;
            break;
    }
    let suit;
    switch (Math.log2(index) % 4) {
        case 0:
            suit = suit_1.Suit.Spade;
            break;
        case 1:
            suit = suit_1.Suit.Heart;
            break;
        case 2:
            suit = suit_1.Suit.Diamond;
            break;
        case 3:
            suit = suit_1.Suit.Club;
            break;
    }
    return new card_1.Card(rank, suit);
}
function cardToInt(card) {
    let rankInt;
    switch (card.rank) {
        case rank_1.Rank.Ace:
            rankInt = 0;
            break;
        case rank_1.Rank.King:
            rankInt = 1;
            break;
        case rank_1.Rank.Queen:
            rankInt = 2;
            break;
        case rank_1.Rank.Jack:
            rankInt = 3;
            break;
        case rank_1.Rank.Ten:
            rankInt = 4;
            break;
        case rank_1.Rank.Nine:
            rankInt = 5;
            break;
        case rank_1.Rank.Eight:
            rankInt = 6;
            break;
        case rank_1.Rank.Seven:
            rankInt = 7;
            break;
        case rank_1.Rank.Six:
            rankInt = 8;
            break;
        case rank_1.Rank.Five:
            rankInt = 9;
            break;
        case rank_1.Rank.Four:
            rankInt = 10;
            break;
        case rank_1.Rank.Trey:
            rankInt = 11;
            break;
        case rank_1.Rank.Deuce:
            rankInt = 12;
            break;
    }
    let suitInt;
    switch (card.suit) {
        case suit_1.Suit.Spade:
            suitInt = 0;
            break;
        case suit_1.Suit.Heart:
            suitInt = 1;
            break;
        case suit_1.Suit.Diamond:
            suitInt = 2;
            break;
        case suit_1.Suit.Club:
            suitInt = 3;
            break;
    }
    return 2 ** (rankInt * 4 + suitInt);
}
//# sourceMappingURL=card-set.js.map