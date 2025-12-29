"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MadeHand = void 0;
const card_set_1 = require("./card-set");
const precalculated_table_1 = require("./precalculated-table");
const rank_1 = require("./rank");
const suit_1 = require("./suit");
/**
 * The final hand that player made at showdown.
 */
class MadeHand {
    /**
     * Returns the MadeHand with the highest power index.
     */
    static findBestFrom(cards) {
        const flushSuit = findFlushSuit(cards);
        if (flushSuit !== null) {
            return new MadeHand(precalculated_table_1.asFlush[hashForFlush(cards, flushSuit)]);
        }
        return new MadeHand(precalculated_table_1.asRainbow[hashForRainbow(cards)]);
    }
    /**
     * Returns the 5 cards that form the best hand from the given cards (typically 7 cards: 2 hole + 5 board).
     *
     * @example
     * ```ts
     * const holeCards = CardSet.parse("KdJd");
     * const board = CardSet.parse("AsKcQh2d7s");
     * const allCards = holeCards.added(board);
     *
     * const bestFive = MadeHand.findBestFiveCards(allCards);
     * // Returns the 5 cards forming the best hand
     *
     * // To find which board cards are used:
     * const usedBoardCards: Card[] = [];
     * for (const card of board) {
     *   if (bestFive.has(card)) {
     *     usedBoardCards.push(card);
     *   }
     * }
     * ```
     */
    static findBestFiveCards(cards) {
        const cardArray = [...cards];
        if (cardArray.length <= 5) {
            return cards;
        }
        const madeHand = MadeHand.findBestFrom(cards);
        const handType = madeHand.type;
        // Group cards by rank and suit
        const byRank = new Map();
        const bySuit = new Map();
        for (const card of cardArray) {
            if (!byRank.has(card.rank))
                byRank.set(card.rank, []);
            byRank.get(card.rank).push(card);
            if (!bySuit.has(card.suit))
                bySuit.set(card.suit, []);
            bySuit.get(card.suit).push(card);
        }
        // Sort ranks by strength (Ace highest)
        const rankOrder = [
            rank_1.Rank.Ace, rank_1.Rank.King, rank_1.Rank.Queen, rank_1.Rank.Jack, rank_1.Rank.Ten,
            rank_1.Rank.Nine, rank_1.Rank.Eight, rank_1.Rank.Seven, rank_1.Rank.Six, rank_1.Rank.Five,
            rank_1.Rank.Four, rank_1.Rank.Trey, rank_1.Rank.Deuce,
        ];
        const sortByRankDesc = (a, b) => rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank);
        // Helper to pick n highest cards from an array
        const pickHighest = (arr, n) => [...arr].sort(sortByRankDesc).slice(0, n);
        switch (handType) {
            case "straight-flush": {
                // Find 5 consecutive cards of the same suit
                for (const [_suit, suitCards] of bySuit) {
                    if (suitCards.length >= 5) {
                        const straight = findStraightCards(suitCards, rankOrder);
                        if (straight)
                            return card_set_1.CardSet.from(straight);
                    }
                }
                break;
            }
            case "quads": {
                // Find 4 of a kind + best kicker
                for (const [rank, rankCards] of byRank) {
                    if (rankCards.length === 4) {
                        const kickers = cardArray.filter((c) => c.rank !== rank);
                        return card_set_1.CardSet.from([...rankCards, ...pickHighest(kickers, 1)]);
                    }
                }
                break;
            }
            case "full-house": {
                // Find trips + pair
                let trips = null;
                let pair = null;
                for (const rank of rankOrder) {
                    const rankCards = byRank.get(rank);
                    if (!rankCards)
                        continue;
                    if (rankCards.length >= 3 && !trips) {
                        trips = rankCards.slice(0, 3);
                    }
                    else if (rankCards.length >= 2 && !pair) {
                        pair = rankCards.slice(0, 2);
                    }
                }
                if (trips && pair) {
                    return card_set_1.CardSet.from([...trips, ...pair]);
                }
                break;
            }
            case "flush": {
                // Find 5 highest cards of flush suit
                for (const [_suit, suitCards] of bySuit) {
                    if (suitCards.length >= 5) {
                        return card_set_1.CardSet.from(pickHighest(suitCards, 5));
                    }
                }
                break;
            }
            case "straight": {
                // Find 5 consecutive cards (any suits)
                const straight = findStraightCards(cardArray, rankOrder);
                if (straight)
                    return card_set_1.CardSet.from(straight);
                break;
            }
            case "trips": {
                // Find 3 of a kind + 2 best kickers
                for (const rank of rankOrder) {
                    const rankCards = byRank.get(rank);
                    if (rankCards && rankCards.length >= 3) {
                        const kickers = cardArray.filter((c) => c.rank !== rank);
                        return card_set_1.CardSet.from([
                            ...rankCards.slice(0, 3),
                            ...pickHighest(kickers, 2),
                        ]);
                    }
                }
                break;
            }
            case "two-pairs": {
                // Find 2 pairs + best kicker
                const pairs = [];
                for (const rank of rankOrder) {
                    const rankCards = byRank.get(rank);
                    if (rankCards && rankCards.length >= 2 && pairs.length < 2) {
                        pairs.push(rankCards.slice(0, 2));
                    }
                }
                if (pairs.length === 2) {
                    const usedRanks = new Set([pairs[0][0].rank, pairs[1][0].rank]);
                    const kickers = cardArray.filter((c) => !usedRanks.has(c.rank));
                    return card_set_1.CardSet.from([
                        ...pairs[0],
                        ...pairs[1],
                        ...pickHighest(kickers, 1),
                    ]);
                }
                break;
            }
            case "pair": {
                // Find pair + 3 best kickers
                for (const rank of rankOrder) {
                    const rankCards = byRank.get(rank);
                    if (rankCards && rankCards.length >= 2) {
                        const kickers = cardArray.filter((c) => c.rank !== rank);
                        return card_set_1.CardSet.from([
                            ...rankCards.slice(0, 2),
                            ...pickHighest(kickers, 3),
                        ]);
                    }
                }
                break;
            }
            case "highcard":
            default: {
                // 5 highest cards
                return card_set_1.CardSet.from(pickHighest(cardArray, 5));
            }
        }
        // Fallback: return 5 highest cards
        return card_set_1.CardSet.from(pickHighest(cardArray, 5));
    }
    constructor(powerIndex) {
        this.powerIndex = powerIndex;
    }
    /**
     * The power index of the MadeHand. `0` is the strongest (the top straight flush), `7462` is the worst trash hand.
     */
    powerIndex;
    /**
     * The type of MadeHand.
     */
    get type() {
        if (this.powerIndex > 6185)
            return "highcard";
        if (this.powerIndex > 3325)
            return "pair";
        if (this.powerIndex > 2467)
            return "two-pairs";
        if (this.powerIndex > 1609)
            return "trips";
        if (this.powerIndex > 1599)
            return "straight";
        if (this.powerIndex > 322)
            return "flush";
        if (this.powerIndex > 166)
            return "full-house";
        if (this.powerIndex > 10)
            return "quads";
        return "straight-flush";
    }
}
exports.MadeHand = MadeHand;
function findFlushSuit(cards) {
    const suitCount = [0, 0, 0, 0];
    let suit = null;
    for (const card of cards) {
        const suitIndex = suitsInOrder.indexOf(card.suit);
        suitCount[suitIndex] = (suitCount[suitIndex] ?? 0) + 1;
        if (suitCount[suitIndex] === 5) {
            suit = card.suit;
        }
    }
    return suit;
}
function hashForFlush(cards, suit) {
    let hash = 0;
    for (const card of cards) {
        if (card.suit === suit) {
            hash += bitEachRank[ranksInOrder.indexOf(card.rank)];
        }
    }
    return hash;
}
const bitEachRank = [
    0x1000, 0x1, 0x2, 0x4, 0x8, 0x10, 0x20, 0x40, 0x80, 0x100, 0x200, 0x400,
    0x800,
];
function hashForRainbow(cards) {
    const cardLengthEachRank = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    let remainingCardLength = 0;
    for (const card of cards) {
        const rankIndex = ranksInOrder.indexOf(card.rank);
        cardLengthEachRank[rankIndex] = (cardLengthEachRank[rankIndex] ?? 0) + 1;
        remainingCardLength += 1;
    }
    let hash = 0;
    for (const rank of ranks) {
        const length = cardLengthEachRank[ranksInOrder.indexOf(rank)];
        if (length === 0)
            continue;
        hash += precalculated_table_1.dpReference[length].get(rank)[remainingCardLength];
        remainingCardLength -= length;
        if (remainingCardLength <= 0)
            break;
    }
    return hash;
}
const ranksInOrder = [
    rank_1.Rank.Ace,
    rank_1.Rank.Deuce,
    rank_1.Rank.Trey,
    rank_1.Rank.Four,
    rank_1.Rank.Five,
    rank_1.Rank.Six,
    rank_1.Rank.Seven,
    rank_1.Rank.Eight,
    rank_1.Rank.Nine,
    rank_1.Rank.Ten,
    rank_1.Rank.Jack,
    rank_1.Rank.Queen,
    rank_1.Rank.King,
];
const suitsInOrder = [suit_1.Suit.Spade, suit_1.Suit.Heart, suit_1.Suit.Diamond, suit_1.Suit.Club];
const ranks = [
    rank_1.Rank.Deuce,
    rank_1.Rank.Trey,
    rank_1.Rank.Four,
    rank_1.Rank.Five,
    rank_1.Rank.Six,
    rank_1.Rank.Seven,
    rank_1.Rank.Eight,
    rank_1.Rank.Nine,
    rank_1.Rank.Ten,
    rank_1.Rank.Jack,
    rank_1.Rank.Queen,
    rank_1.Rank.King,
    rank_1.Rank.Ace,
];
/**
 * Finds 5 consecutive cards forming the highest straight.
 * Handles A-2-3-4-5 (wheel) as well.
 */
function findStraightCards(cards, rankOrder) {
    // Group by rank, keeping one card per rank
    const byRank = new Map();
    for (const card of cards) {
        if (!byRank.has(card.rank)) {
            byRank.set(card.rank, card);
        }
    }
    // Extended rank order for wheel straight (A can be low)
    const extendedRankOrder = [
        ...rankOrder,
        rank_1.Rank.Ace, // Add Ace at end for wheel check
    ];
    // Check for 5 consecutive ranks starting from highest
    for (let start = 0; start <= extendedRankOrder.length - 5; start++) {
        const straightRanks = extendedRankOrder.slice(start, start + 5);
        const straightCards = [];
        for (const rank of straightRanks) {
            const card = byRank.get(rank);
            if (card) {
                straightCards.push(card);
            }
        }
        if (straightCards.length === 5) {
            return straightCards;
        }
    }
    return null;
}
//# sourceMappingURL=made-hand.js.map