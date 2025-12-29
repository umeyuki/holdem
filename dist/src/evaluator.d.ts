import { CardSet } from "./card-set";
import { HandRange } from "./hand-range";
import { MadeHand } from "./made-hand";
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
export declare abstract class Evaluator implements Iterable<Matchup> {
    constructor({ board, players, deadCards, probabilityResolution, }: {
        board: Evaluator["board"];
        players: Evaluator["players"];
        /**
         * Cards that are known to be dead (e.g., folded players' hands).
         * These cards will be excluded from the deck when calculating equity.
         */
        deadCards?: CardSet;
        /**
         * The resolution of probability. Default is `12`.
         */
        probabilityResolution?: number;
    });
    /**
     * The initial board cards for the situation.
     */
    readonly board: CardSet;
    /**
     * The HandRange(s) that the players have.
     */
    readonly players: HandRange[];
    /**
     * Cards that are known to be dead (e.g., folded players' hands).
     */
    readonly deadCards: CardSet;
    protected readonly resolvedPlayers: CardSet[][];
    abstract [Symbol.iterator](): Iterator<Matchup>;
    /**
     * Compares hands in best form that each one can make.
     *
     * @internal
     */
    protected showdown(holeCardPairs: CardSet[], board: CardSet): Matchup;
}
/**
 * The eventual situation of the evaluation and its result.
 */
export interface Matchup {
    /**
     * The eventual board card in the situation.
     */
    readonly board: CardSet;
    /**
     * Result of each player in the situation.
     */
    readonly players: {
        cards: CardSet;
        hand: MadeHand;
        win: boolean;
    }[];
    /**
     * Number of the players won the pot.
     */
    readonly wonPlayerCount: number;
}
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
export declare class MontecarloEvaluator extends Evaluator {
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
    take(times: number): Iterable<Matchup>;
    [Symbol.iterator](): Iterator<Matchup>;
}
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
export declare class ExhaustiveEvaluator extends Evaluator {
    [Symbol.iterator](): Iterator<Matchup>;
}
//# sourceMappingURL=evaluator.d.ts.map