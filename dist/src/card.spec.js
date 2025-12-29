"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const card_1 = require("./card");
const rank_1 = require("./rank");
const suit_1 = require("./suit");
(0, globals_1.describe)("Card.parse()", () => {
    (0, globals_1.it)('parses "As" into Card<As>', () => {
        (0, globals_1.expect)(card_1.Card.parse("As")).toEqual(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade));
    });
    (0, globals_1.it)('parses "2s" into Card<2s>', () => {
        (0, globals_1.expect)(card_1.Card.parse("2s")).toEqual(new card_1.Card(rank_1.Rank.Deuce, suit_1.Suit.Spade));
    });
    (0, globals_1.it)('parses "Ad" into Card<Ad>', () => {
        (0, globals_1.expect)(card_1.Card.parse("Ad")).toEqual(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Diamond));
    });
    (0, globals_1.it)('parses "Kc" into Card<Ad>', () => {
        (0, globals_1.expect)(card_1.Card.parse("Kc")).toEqual(new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club));
    });
    (0, globals_1.it)('throws an error because "AS" is invalid string', () => {
        (0, globals_1.expect)(() => card_1.Card.parse("AS")).toThrowErrorMatchingInlineSnapshot(`""AS" is not a valid string for Card.parse()."`);
    });
    (0, globals_1.it)('throws an error because "as" is invalid string', () => {
        (0, globals_1.expect)(() => card_1.Card.parse("as")).toThrowErrorMatchingInlineSnapshot(`""as" is not a valid string for Card.parse()."`);
    });
    (0, globals_1.it)('throws an error because "sA" is invalid string', () => {
        (0, globals_1.expect)(() => card_1.Card.parse("sA")).toThrowErrorMatchingInlineSnapshot(`""sA" is not a valid string for Card.parse()."`);
    });
    (0, globals_1.it)('throws an error because "Ak" is invalid string', () => {
        (0, globals_1.expect)(() => card_1.Card.parse("Ak")).toThrowErrorMatchingInlineSnapshot(`""Ak" is not a valid string for Card.parse()."`);
    });
    (0, globals_1.it)('throws an error because "" is invalid string', () => {
        (0, globals_1.expect)(() => card_1.Card.parse("")).toThrowErrorMatchingInlineSnapshot(`""" is not a valid string for Card.parse()."`);
    });
});
(0, globals_1.describe)("Card#compare()", () => {
    test("Card<As>.compare(Card<6h>) returns negative integer", () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade).compare(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Heart))).toBeLessThan(0);
    });
    test("Card<Qs>.compare(Card<Ah>) returns positive integer", () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Spade).compare(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Heart))).toBeGreaterThan(0);
    });
    test("Card<Ac>.compare(Card<Ac>) returns 0", () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Club).compare(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Club))).toBe(0);
    });
});
(0, globals_1.describe)("Card#format()", () => {
    (0, globals_1.it)('stringifies Card<As> into "As"', () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade).format()).toBe("As");
    });
    (0, globals_1.it)('stringifies Card<2c> into "2c"', () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Deuce, suit_1.Suit.Club).format()).toBe("2c");
    });
    (0, globals_1.it)('stringifies Card<9d> into "9d"', () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Nine, suit_1.Suit.Diamond).format()).toBe("9d");
    });
    (0, globals_1.it)('stringifies Card<Qh> into "Qh"', () => {
        (0, globals_1.expect)(new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart).format()).toBe("Qh");
    });
});
//# sourceMappingURL=card.spec.js.map