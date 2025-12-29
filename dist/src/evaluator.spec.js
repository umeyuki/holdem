"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const evaluator_1 = require("./evaluator");
const card_set_1 = require("./card-set");
const hand_range_1 = require("./hand-range");
(0, globals_1.describe)("MontecarloEvaluator", () => {
    it("evaluates the situation (situation #1)", () => {
        const players = [hand_range_1.HandRange.parse("KdJd"), hand_range_1.HandRange.parse("Ah3h")];
        const evaluator = new evaluator_1.MontecarloEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            probabilityResolution: 1,
        });
        const playerWinCounts = Array.from(players, () => 0);
        let timesEvaluated = 0;
        for (const matchup of evaluator.take(100000)) {
            for (const [i, player] of matchup.players.entries()) {
                if (player.win) {
                    playerWinCounts[i] = (playerWinCounts[i] ?? 0) + 1 / matchup.wonPlayerCount;
                }
            }
            timesEvaluated += 1;
        }
        expect(playerWinCounts[0] / timesEvaluated).toBeCloseTo(9 / 44, 2);
        expect(playerWinCounts[1] / timesEvaluated).toBeCloseTo(35 / 44, 2);
    });
    it("evaluates the situation (situation #2)", () => {
        const players = [
            hand_range_1.HandRange.parse("AKs"),
            hand_range_1.HandRange.parse("Th9h"),
            hand_range_1.HandRange.parse("6s6h"),
        ];
        const evaluator = new evaluator_1.MontecarloEvaluator({
            board: card_set_1.CardSet.parse("4s5hQhTd"),
            players,
            probabilityResolution: 1,
        });
        const playerWinCounts = Array.from(players, () => 0);
        let timesEvaluated = 0;
        for (const matchup of evaluator.take(100000)) {
            for (const [i, player] of matchup.players.entries()) {
                if (player.win) {
                    playerWinCounts[i] = (playerWinCounts[i] ?? 0) + 1 / matchup.wonPlayerCount;
                }
            }
            timesEvaluated += 1;
        }
        expect(playerWinCounts[0] / timesEvaluated).toBeCloseTo(36 / 168, 2);
        expect(playerWinCounts[1] / timesEvaluated).toBeCloseTo(124 / 168, 2);
        expect(playerWinCounts[2] / timesEvaluated).toBeCloseTo(8 / 168, 2);
    });
});
(0, globals_1.describe)("MontecarloEvaluator with deadCards", () => {
    it("excludes dead cards from the deck", () => {
        const players = [hand_range_1.HandRange.parse("KdJd"), hand_range_1.HandRange.parse("Ah3h")];
        const evaluatorWithoutDeadCards = new evaluator_1.MontecarloEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            probabilityResolution: 1,
        });
        const evaluatorWithDeadCards = new evaluator_1.MontecarloEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            deadCards: card_set_1.CardSet.parse("5s6s"),
            probabilityResolution: 1,
        });
        const withoutDeadCardsResults = [];
        const withDeadCardsResults = [];
        for (const matchup of evaluatorWithoutDeadCards.take(1000)) {
            withoutDeadCardsResults.push(matchup.board);
        }
        for (const matchup of evaluatorWithDeadCards.take(1000)) {
            withDeadCardsResults.push(matchup.board);
            expect(matchup.board.has(card_set_1.CardSet.parse("5s"))).toBe(false);
            expect(matchup.board.has(card_set_1.CardSet.parse("6s"))).toBe(false);
        }
    });
});
(0, globals_1.describe)("ExhaustiveEvaluator", () => {
    it("evaluates the situation (situation #1)", () => {
        const players = [hand_range_1.HandRange.parse("KdJd"), hand_range_1.HandRange.parse("Ah3h")];
        const evaluator = new evaluator_1.ExhaustiveEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            probabilityResolution: 1,
        });
        const playerWinCounts = Array.from(players, () => 0);
        let timesEvaluated = 0;
        for (const matchup of evaluator) {
            for (const [i, player] of matchup.players.entries()) {
                if (player.win) {
                    playerWinCounts[i] = (playerWinCounts[i] ?? 0) + 1 / matchup.wonPlayerCount;
                }
            }
            timesEvaluated += 1;
        }
        expect(playerWinCounts[0] / timesEvaluated).toBeCloseTo(9 / 44, 2);
        expect(playerWinCounts[1] / timesEvaluated).toBeCloseTo(35 / 44, 2);
    });
    it("evaluates the situation (situation #2)", () => {
        const players = [
            hand_range_1.HandRange.parse("AKs"),
            hand_range_1.HandRange.parse("Th9h"),
            hand_range_1.HandRange.parse("6s6h"),
        ];
        const evaluator = new evaluator_1.ExhaustiveEvaluator({
            board: card_set_1.CardSet.parse("4s5hQhTd"),
            players,
            probabilityResolution: 1,
        });
        const playerWinCounts = Array.from(players, () => 0);
        let timesEvaluated = 0;
        for (const matchup of evaluator) {
            for (const [i, player] of matchup.players.entries()) {
                if (player.win) {
                    playerWinCounts[i] = (playerWinCounts[i] ?? 0) + 1 / matchup.wonPlayerCount;
                }
            }
            timesEvaluated += 1;
        }
        expect(playerWinCounts[0] / timesEvaluated).toBeCloseTo(36 / 168, 2);
        expect(playerWinCounts[1] / timesEvaluated).toBeCloseTo(124 / 168, 2);
        expect(playerWinCounts[2] / timesEvaluated).toBeCloseTo(8 / 168, 2);
    });
});
(0, globals_1.describe)("ExhaustiveEvaluator with deadCards", () => {
    it("excludes dead cards from the deck", () => {
        const players = [hand_range_1.HandRange.parse("KdJd"), hand_range_1.HandRange.parse("Ah3h")];
        const evaluatorWithDeadCards = new evaluator_1.ExhaustiveEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            deadCards: card_set_1.CardSet.parse("5s6s"),
            probabilityResolution: 1,
        });
        for (const matchup of evaluatorWithDeadCards) {
            expect(matchup.board.has(card_set_1.CardSet.parse("5s"))).toBe(false);
            expect(matchup.board.has(card_set_1.CardSet.parse("6s"))).toBe(false);
        }
    });
    it("produces fewer combinations when dead cards are specified", () => {
        const players = [hand_range_1.HandRange.parse("KdJd"), hand_range_1.HandRange.parse("Ah3h")];
        const evaluatorWithoutDeadCards = new evaluator_1.ExhaustiveEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            probabilityResolution: 1,
        });
        const evaluatorWithDeadCards = new evaluator_1.ExhaustiveEvaluator({
            board: card_set_1.CardSet.parse("AsKcQh2d"),
            players,
            deadCards: card_set_1.CardSet.parse("5s6s"),
            probabilityResolution: 1,
        });
        let countWithoutDeadCards = 0;
        let countWithDeadCards = 0;
        for (const _ of evaluatorWithoutDeadCards) {
            countWithoutDeadCards += 1;
        }
        for (const _ of evaluatorWithDeadCards) {
            countWithDeadCards += 1;
        }
        expect(countWithDeadCards).toBeLessThan(countWithoutDeadCards);
    });
});
//# sourceMappingURL=evaluator.spec.js.map