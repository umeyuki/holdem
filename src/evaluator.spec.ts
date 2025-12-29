import { describe } from "@jest/globals";
import { ExhaustiveEvaluator, MontecarloEvaluator } from "./evaluator";
import { CardSet } from "./card-set";
import { HandRange } from "./hand-range";

describe("MontecarloEvaluator", () => {
  it("evaluates the situation (situation #1)", () => {
    const players = [HandRange.parse("KdJd"), HandRange.parse("Ah3h")];
    const evaluator = new MontecarloEvaluator({
      board: CardSet.parse("AsKcQh2d"),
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

    expect(playerWinCounts[0]! / timesEvaluated).toBeCloseTo(9 / 44, 2);
    expect(playerWinCounts[1]! / timesEvaluated).toBeCloseTo(35 / 44, 2);
  });

  it("evaluates the situation (situation #2)", () => {
    const players = [
      HandRange.parse("AKs"),
      HandRange.parse("Th9h"),
      HandRange.parse("6s6h"),
    ];
    const evaluator = new MontecarloEvaluator({
      board: CardSet.parse("4s5hQhTd"),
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

    expect(playerWinCounts[0]! / timesEvaluated).toBeCloseTo(36 / 168, 2);
    expect(playerWinCounts[1]! / timesEvaluated).toBeCloseTo(124 / 168, 2);
    expect(playerWinCounts[2]! / timesEvaluated).toBeCloseTo(8 / 168, 2);
  });
});

describe("MontecarloEvaluator with deadCards", () => {
  it("excludes dead cards from the deck", () => {
    const players = [HandRange.parse("KdJd"), HandRange.parse("Ah3h")];

    const evaluatorWithoutDeadCards = new MontecarloEvaluator({
      board: CardSet.parse("AsKcQh2d"),
      players,
      probabilityResolution: 1,
    });

    const evaluatorWithDeadCards = new MontecarloEvaluator({
      board: CardSet.parse("AsKcQh2d"),
      players,
      deadCards: CardSet.parse("5s6s"),
      probabilityResolution: 1,
    });

    const withoutDeadCardsResults: CardSet[] = [];
    const withDeadCardsResults: CardSet[] = [];

    for (const matchup of evaluatorWithoutDeadCards.take(1000)) {
      withoutDeadCardsResults.push(matchup.board);
    }

    for (const matchup of evaluatorWithDeadCards.take(1000)) {
      withDeadCardsResults.push(matchup.board);
      expect(matchup.board.has(CardSet.parse("5s"))).toBe(false);
      expect(matchup.board.has(CardSet.parse("6s"))).toBe(false);
    }
  });
});

describe("ExhaustiveEvaluator", () => {
  it("evaluates the situation (situation #1)", () => {
    const players = [HandRange.parse("KdJd"), HandRange.parse("Ah3h")];
    const evaluator = new ExhaustiveEvaluator({
      board: CardSet.parse("AsKcQh2d"),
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

    expect(playerWinCounts[0]! / timesEvaluated).toBeCloseTo(9 / 44, 2);
    expect(playerWinCounts[1]! / timesEvaluated).toBeCloseTo(35 / 44, 2);
  });

  it("evaluates the situation (situation #2)", () => {
    const players = [
      HandRange.parse("AKs"),
      HandRange.parse("Th9h"),
      HandRange.parse("6s6h"),
    ];
    const evaluator = new ExhaustiveEvaluator({
      board: CardSet.parse("4s5hQhTd"),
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

    expect(playerWinCounts[0]! / timesEvaluated).toBeCloseTo(36 / 168, 2);
    expect(playerWinCounts[1]! / timesEvaluated).toBeCloseTo(124 / 168, 2);
    expect(playerWinCounts[2]! / timesEvaluated).toBeCloseTo(8 / 168, 2);
  });
});

describe("ExhaustiveEvaluator with deadCards", () => {
  it("excludes dead cards from the deck", () => {
    const players = [HandRange.parse("KdJd"), HandRange.parse("Ah3h")];

    const evaluatorWithDeadCards = new ExhaustiveEvaluator({
      board: CardSet.parse("AsKcQh2d"),
      players,
      deadCards: CardSet.parse("5s6s"),
      probabilityResolution: 1,
    });

    for (const matchup of evaluatorWithDeadCards) {
      expect(matchup.board.has(CardSet.parse("5s"))).toBe(false);
      expect(matchup.board.has(CardSet.parse("6s"))).toBe(false);
    }
  });

  it("produces fewer combinations when dead cards are specified", () => {
    const players = [HandRange.parse("KdJd"), HandRange.parse("Ah3h")];

    const evaluatorWithoutDeadCards = new ExhaustiveEvaluator({
      board: CardSet.parse("AsKcQh2d"),
      players,
      probabilityResolution: 1,
    });

    const evaluatorWithDeadCards = new ExhaustiveEvaluator({
      board: CardSet.parse("AsKcQh2d"),
      players,
      deadCards: CardSet.parse("5s6s"),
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
