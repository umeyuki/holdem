import { Card } from "./card";
import { CardSet } from "./card-set";
import { asFlush, asRainbow, dpReference } from "./precalculated-table";
import { Rank } from "./rank";
import { Suit } from "./suit";

export type MadeHandType =
  | "highcard"
  | "pair"
  | "two-pairs"
  | "trips"
  | "straight"
  | "flush"
  | "full-house"
  | "quads"
  | "straight-flush";

/**
 * The final hand that player made at showdown.
 */
export class MadeHand {
  /**
   * Returns the MadeHand with the highest power index.
   */
  static findBestFrom(cards: CardSet): MadeHand {
    const flushSuit = findFlushSuit(cards);

    if (flushSuit !== null) {
      return new MadeHand(asFlush[hashForFlush(cards, flushSuit)]!);
    }

    return new MadeHand(asRainbow[hashForRainbow(cards)]!);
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
  static findBestFiveCards(cards: CardSet): CardSet {
    const cardArray = [...cards];

    if (cardArray.length <= 5) {
      return cards;
    }

    const madeHand = MadeHand.findBestFrom(cards);
    const handType = madeHand.type;

    // Group cards by rank and suit
    const byRank = new Map<Rank, Card[]>();
    const bySuit = new Map<Suit, Card[]>();

    for (const card of cardArray) {
      if (!byRank.has(card.rank)) byRank.set(card.rank, []);
      byRank.get(card.rank)!.push(card);

      if (!bySuit.has(card.suit)) bySuit.set(card.suit, []);
      bySuit.get(card.suit)!.push(card);
    }

    // Sort ranks by strength (Ace highest)
    const rankOrder: Rank[] = [
      Rank.Ace, Rank.King, Rank.Queen, Rank.Jack, Rank.Ten,
      Rank.Nine, Rank.Eight, Rank.Seven, Rank.Six, Rank.Five,
      Rank.Four, Rank.Trey, Rank.Deuce,
    ];

    const sortByRankDesc = (a: Card, b: Card) =>
      rankOrder.indexOf(a.rank) - rankOrder.indexOf(b.rank);

    // Helper to pick n highest cards from an array
    const pickHighest = (arr: Card[], n: number): Card[] =>
      [...arr].sort(sortByRankDesc).slice(0, n);

    switch (handType) {
      case "straight-flush": {
        // Find 5 consecutive cards of the same suit
        for (const [_suit, suitCards] of bySuit) {
          if (suitCards.length >= 5) {
            const straight = findStraightCards(suitCards, rankOrder);
            if (straight) return CardSet.from(straight);
          }
        }
        break;
      }

      case "quads": {
        // Find 4 of a kind + best kicker
        for (const [rank, rankCards] of byRank) {
          if (rankCards.length === 4) {
            const kickers = cardArray.filter((c) => c.rank !== rank);
            return CardSet.from([...rankCards, ...pickHighest(kickers, 1)]);
          }
        }
        break;
      }

      case "full-house": {
        // Find trips + pair
        let trips: Card[] | null = null;
        let pair: Card[] | null = null;

        for (const rank of rankOrder) {
          const rankCards = byRank.get(rank);
          if (!rankCards) continue;

          if (rankCards.length >= 3 && !trips) {
            trips = rankCards.slice(0, 3);
          } else if (rankCards.length >= 2 && !pair) {
            pair = rankCards.slice(0, 2);
          }
        }

        if (trips && pair) {
          return CardSet.from([...trips, ...pair]);
        }
        break;
      }

      case "flush": {
        // Find 5 highest cards of flush suit
        for (const [_suit, suitCards] of bySuit) {
          if (suitCards.length >= 5) {
            return CardSet.from(pickHighest(suitCards, 5));
          }
        }
        break;
      }

      case "straight": {
        // Find 5 consecutive cards (any suits)
        const straight = findStraightCards(cardArray, rankOrder);
        if (straight) return CardSet.from(straight);
        break;
      }

      case "trips": {
        // Find 3 of a kind + 2 best kickers
        for (const rank of rankOrder) {
          const rankCards = byRank.get(rank);
          if (rankCards && rankCards.length >= 3) {
            const kickers = cardArray.filter((c) => c.rank !== rank);
            return CardSet.from([
              ...rankCards.slice(0, 3),
              ...pickHighest(kickers, 2),
            ]);
          }
        }
        break;
      }

      case "two-pairs": {
        // Find 2 pairs + best kicker
        const pairs: Card[][] = [];
        for (const rank of rankOrder) {
          const rankCards = byRank.get(rank);
          if (rankCards && rankCards.length >= 2 && pairs.length < 2) {
            pairs.push(rankCards.slice(0, 2));
          }
        }
        if (pairs.length === 2) {
          const usedRanks = new Set([pairs[0]![0]!.rank, pairs[1]![0]!.rank]);
          const kickers = cardArray.filter((c) => !usedRanks.has(c.rank));
          return CardSet.from([
            ...pairs[0]!,
            ...pairs[1]!,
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
            return CardSet.from([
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
        return CardSet.from(pickHighest(cardArray, 5));
      }
    }

    // Fallback: return 5 highest cards
    return CardSet.from(pickHighest(cardArray, 5));
  }

  private constructor(powerIndex: number) {
    this.powerIndex = powerIndex;
  }

  /**
   * The power index of the MadeHand. `0` is the strongest (the top straight flush), `7462` is the worst trash hand.
   */
  readonly powerIndex: number;

  /**
   * The type of MadeHand.
   */
  get type(): MadeHandType {
    if (this.powerIndex > 6185) return "highcard";
    if (this.powerIndex > 3325) return "pair";
    if (this.powerIndex > 2467) return "two-pairs";
    if (this.powerIndex > 1609) return "trips";
    if (this.powerIndex > 1599) return "straight";
    if (this.powerIndex > 322) return "flush";
    if (this.powerIndex > 166) return "full-house";
    if (this.powerIndex > 10) return "quads";

    return "straight-flush";
  }
}

function findFlushSuit(cards: CardSet): Suit | null {
  const suitCount = [0, 0, 0, 0];
  let suit: Suit | null = null;

  for (const card of cards) {
    const suitIndex = suitsInOrder.indexOf(card.suit);
    suitCount[suitIndex] = (suitCount[suitIndex] ?? 0) + 1;

    if (suitCount[suitIndex] === 5) {
      suit = card.suit;
    }
  }

  return suit;
}

function hashForFlush(cards: CardSet, suit: Suit): number {
  let hash = 0;

  for (const card of cards) {
    if (card.suit === suit) {
      hash += bitEachRank[ranksInOrder.indexOf(card.rank)]!;
    }
  }

  return hash;
}

const bitEachRank = [
  0x1000, 0x1, 0x2, 0x4, 0x8, 0x10, 0x20, 0x40, 0x80, 0x100, 0x200, 0x400,
  0x800,
];

function hashForRainbow(cards: CardSet): number {
  const cardLengthEachRank = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  let remainingCardLength = 0;

  for (const card of cards) {
    const rankIndex = ranksInOrder.indexOf(card.rank);
    cardLengthEachRank[rankIndex] = (cardLengthEachRank[rankIndex] ?? 0) + 1;
    remainingCardLength += 1;
  }

  let hash = 0;

  for (const rank of ranks) {
    const length = cardLengthEachRank[ranksInOrder.indexOf(rank)]!;

    if (length === 0) continue;

    hash += dpReference[length]!.get(rank)![remainingCardLength]!;
    remainingCardLength -= length;

    if (remainingCardLength <= 0) break;
  }

  return hash;
}

const ranksInOrder: Rank[] = [
  Rank.Ace,
  Rank.Deuce,
  Rank.Trey,
  Rank.Four,
  Rank.Five,
  Rank.Six,
  Rank.Seven,
  Rank.Eight,
  Rank.Nine,
  Rank.Ten,
  Rank.Jack,
  Rank.Queen,
  Rank.King,
];

const suitsInOrder: Suit[] = [Suit.Spade, Suit.Heart, Suit.Diamond, Suit.Club];

const ranks: Rank[] = [
  Rank.Deuce,
  Rank.Trey,
  Rank.Four,
  Rank.Five,
  Rank.Six,
  Rank.Seven,
  Rank.Eight,
  Rank.Nine,
  Rank.Ten,
  Rank.Jack,
  Rank.Queen,
  Rank.King,
  Rank.Ace,
];

/**
 * Finds 5 consecutive cards forming the highest straight.
 * Handles A-2-3-4-5 (wheel) as well.
 */
function findStraightCards(cards: Card[], rankOrder: Rank[]): Card[] | null {
  // Group by rank, keeping one card per rank
  const byRank = new Map<Rank, Card>();
  for (const card of cards) {
    if (!byRank.has(card.rank)) {
      byRank.set(card.rank, card);
    }
  }

  // Extended rank order for wheel straight (A can be low)
  const extendedRankOrder: Rank[] = [
    ...rankOrder,
    Rank.Ace, // Add Ace at end for wheel check
  ];

  // Check for 5 consecutive ranks starting from highest
  for (let start = 0; start <= extendedRankOrder.length - 5; start++) {
    const straightRanks = extendedRankOrder.slice(start, start + 5);
    const straightCards: Card[] = [];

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
