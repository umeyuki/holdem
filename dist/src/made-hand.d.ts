import { CardSet } from "./card-set";
export type MadeHandType = "highcard" | "pair" | "two-pairs" | "trips" | "straight" | "flush" | "full-house" | "quads" | "straight-flush";
/**
 * The final hand that player made at showdown.
 */
export declare class MadeHand {
    /**
     * Returns the MadeHand with the highest power index.
     */
    static findBestFrom(cards: CardSet): MadeHand;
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
    static findBestFiveCards(cards: CardSet): CardSet;
    private constructor();
    /**
     * The power index of the MadeHand. `0` is the strongest (the top straight flush), `7462` is the worst trash hand.
     */
    readonly powerIndex: number;
    /**
     * The type of MadeHand.
     */
    get type(): MadeHandType;
}
//# sourceMappingURL=made-hand.d.ts.map