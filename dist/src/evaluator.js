"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExhaustiveEvaluator = exports.MontecarloEvaluator = exports.Evaluator = void 0;
const card_1 = require("./card");
const card_set_1 = require("./card-set");
const made_hand_1 = require("./made-hand");
const rank_1 = require("./rank");
const suit_1 = require("./suit");
/**
 * A class that evaluates equity of each player in a certain situation.
 *
 * You can use either of:
 *
 * - `new MontecarloEvaluator()` - randomly decides the possible situations can come and evaluate equities.
 * - `new ExhaustiveEvaluator()` - exhaustively iterates all the possible situations and evaluate equities.
 *
 * Evaluator implements `Iterable<Matchup>` so you can use it in for-loop.
 *
 * @example
 * ```ts
 * const evaluator = new ExhaustiveEvaluator({
 *   board: CardSet.parse("AsKcQh2d"),
 *   players: [
 *     HandRange.parse("KdJd"),
 *     HandRange.parse("Ah3h"),
 *   ],
 * });
 *
 * for (const matchup of evaluator) {
 *   // ...
 * }
 * ```
 */
class Evaluator {
    constructor({ board, players, deadCards = card_set_1.CardSet.empty(), probabilityResolution = 12, }) {
        this.board = board;
        this.players = players;
        this.deadCards = deadCards;
        this.resolvedPlayers = this.players.map((handRange) => {
            const cardSetList = [];
            for (const [cardSet, probability] of handRange) {
                for (let i = 0; i < Math.round(probability * probabilityResolution); ++i) {
                    cardSetList.push(cardSet);
                }
            }
            return cardSetList;
        });
    }
    /**
     * The initial board cards for the situation.
     */
    board;
    /**
     * The HandRange(s) that the players have.
     */
    players;
    /**
     * Cards that are known to be dead (e.g., folded players' hands).
     */
    deadCards;
    resolvedPlayers;
    /**
     * Compares hands in best form that each one can make.
     *
     * @internal
     */
    showdown(holeCardPairs, board) {
        const players = [];
        const wonPlayerIndexes = new Set();
        let strongestPowerIndex = Number.MAX_SAFE_INTEGER;
        for (const [i, holeCardPair] of holeCardPairs.entries()) {
            const madeHand = made_hand_1.MadeHand.findBestFrom(holeCardPair.added(board));
            if (madeHand.powerIndex <= strongestPowerIndex) {
                if (madeHand.powerIndex < strongestPowerIndex) {
                    wonPlayerIndexes.clear();
                    strongestPowerIndex = madeHand.powerIndex;
                }
                wonPlayerIndexes.add(i);
            }
            players.push({
                cards: holeCardPair,
                hand: madeHand,
            });
        }
        return {
            board,
            players: players.map((p, i) => ({ ...p, win: wonPlayerIndexes.has(i) })),
            wonPlayerCount: wonPlayerIndexes.size,
        };
    }
}
exports.Evaluator = Evaluator;
/**
 * An Evaluator that does montecarlo simulation for certain times.
 *
 * Do not forget to call `#take()` because this evaluator can run unlimited times.
 *
 * @example
 * ```ts
 * const evaluator = new MontecarloEvaluator({
 *   board: CardSet.parse("AsKcQh2d"),
 *   players: [
 *     HandRange.parse("KdJd"),
 *     HandRange.parse("Ah3h"),
 *   ],
 * });
 *
 * for (const matchup of evaluator.take(10000)) {
 *   // ...
 * }
 * ```
 */
class MontecarloEvaluator extends Evaluator {
    /**
     * Limits times to run and returns `Iterable<Matchup>`.
     *
     * @example
     * ```ts
     * const evaluator = new MontecarloEvaluator({
     *   board: CardSet.parse("AsKcQh2d"),
     *   players: [
     *     HandRange.parse("KdJd"),
     *     HandRange.parse("Ah3h"),
     *   ],
     * });
     *
     * for (const matchup of evaluator.take(10000)) {
     *   // ...
     * }
     * ```
     */
    take(times) {
        const self = this;
        return {
            [Symbol.iterator]: function* () {
                const gen = self[Symbol.iterator]();
                for (let i = 0; i < times; ++i) {
                    const { value, done } = gen.next();
                    yield value;
                    if (done)
                        break;
                }
            },
        };
    }
    *[Symbol.iterator]() {
        while (true) {
            let deck = card_set_1.CardSet.full().removed(this.board).removed(this.deadCards);
            let board = this.board;
            const holeCardPairs = this.resolvedPlayers.map((hr) => hr[~~(Math.random() * hr.length)]);
            let isPossible = true;
            for (const cardPair of holeCardPairs) {
                if (!deck.has(cardPair)) {
                    isPossible = false;
                    break;
                }
                deck = deck.removed(cardPair);
            }
            if (!isPossible)
                continue;
            for (let i = board.size; i < 5;) {
                const card = pickRandomCard();
                if (deck.has(card)) {
                    deck = deck.removed(card);
                    board = board.added(card);
                    i += 1;
                }
            }
            yield this.showdown(holeCardPairs, board);
        }
    }
}
exports.MontecarloEvaluator = MontecarloEvaluator;
/**
 * An Evaluator that exhaustively simulates all the possible situations. This is suitable for the situation that has only small number of possible futures.
 *
 * @example
 * ```ts
 * const evaluator = new ExhaustiveEvaluator({
 *   board: CardSet.parse("AsKcQh2d"),
 *   players: [
 *     HandRange.parse("KdJd"),
 *     HandRange.parse("Ah3h"),
 *   ],
 * });
 *
 * for (const matchup of evaluator) {
 *   // ...
 * }
 * ```
 */
class ExhaustiveEvaluator extends Evaluator {
    *[Symbol.iterator]() {
        const stack = [];
        stack.push({
            deck: card_set_1.CardSet.full().removed(this.board).removed(this.deadCards),
            holeCardPairs: [],
            board: this.board,
        });
        while (stack.length >= 1) {
            const { deck, holeCardPairs, board } = stack.pop();
            if (holeCardPairs.length < this.resolvedPlayers.length) {
                const nextPlayerIndex = holeCardPairs.length;
                for (const holeCardPair of this.resolvedPlayers[nextPlayerIndex]) {
                    if (!deck.has(holeCardPair))
                        continue;
                    stack.push({
                        deck: deck.removed(holeCardPair),
                        holeCardPairs: [...holeCardPairs, holeCardPair],
                        board,
                    });
                }
                continue;
            }
            if (board.size < 5) {
                for (const card of deck) {
                    stack.push({
                        deck: deck.removed(card),
                        holeCardPairs,
                        board: board.added(card),
                    });
                }
                continue;
            }
            yield this.showdown(holeCardPairs, board);
        }
    }
}
exports.ExhaustiveEvaluator = ExhaustiveEvaluator;
/**
 * Returns a randomly-chosen Card.
 *
 * @example
 * ```ts
 * pickRandomCard();  // => Card (at random)
 * ```
 */
function pickRandomCard() {
    return new card_1.Card(ranks[Math.floor(Math.random() * ranks.length)], suits[Math.floor(Math.random() * suits.length)]);
}
const ranks = [
    rank_1.Rank.Ace,
    rank_1.Rank.King,
    rank_1.Rank.Queen,
    rank_1.Rank.Jack,
    rank_1.Rank.Ten,
    rank_1.Rank.Nine,
    rank_1.Rank.Eight,
    rank_1.Rank.Seven,
    rank_1.Rank.Six,
    rank_1.Rank.Five,
    rank_1.Rank.Four,
    rank_1.Rank.Trey,
    rank_1.Rank.Deuce,
];
const suits = [suit_1.Suit.Spade, suit_1.Suit.Heart, suit_1.Suit.Diamond, suit_1.Suit.Club];
//# sourceMappingURL=evaluator.js.map