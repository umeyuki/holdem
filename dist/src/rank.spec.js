"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const rank_1 = require("./rank");
(0, globals_1.describe)("Rank.parse()", () => {
    (0, globals_1.it)('parses "A" into Rank.Ace', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("A")).toBe(rank_1.Rank.Ace);
    });
    (0, globals_1.it)('parses "K" into Rank.King', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("K")).toBe(rank_1.Rank.King);
    });
    (0, globals_1.it)('parses "Q" into Rank.Queen', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("Q")).toBe(rank_1.Rank.Queen);
    });
    (0, globals_1.it)('parses "J" into Rank.Jack', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("J")).toBe(rank_1.Rank.Jack);
    });
    (0, globals_1.it)('parses "T" into Rank.Ten', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("T")).toBe(rank_1.Rank.Ten);
    });
    (0, globals_1.it)('parses "9" into Rank.Nine', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("9")).toBe(rank_1.Rank.Nine);
    });
    (0, globals_1.it)('parses "8" into Rank.Eight', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("8")).toBe(rank_1.Rank.Eight);
    });
    (0, globals_1.it)('parses "7" into Rank.Seven', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("7")).toBe(rank_1.Rank.Seven);
    });
    (0, globals_1.it)('parses "6" into Rank.Six', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("6")).toBe(rank_1.Rank.Six);
    });
    (0, globals_1.it)('parses "5" into Rank.Five', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("5")).toBe(rank_1.Rank.Five);
    });
    (0, globals_1.it)('parses "4" into Rank.Four', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("4")).toBe(rank_1.Rank.Four);
    });
    (0, globals_1.it)('parses "3" into Rank.Trey', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("3")).toBe(rank_1.Rank.Trey);
    });
    (0, globals_1.it)('parses "2" into Rank.Deuce', () => {
        (0, globals_1.expect)(rank_1.Rank.parse("2")).toBe(rank_1.Rank.Deuce);
    });
    (0, globals_1.it)('throws an error because "a" is not a valid string', () => {
        (0, globals_1.expect)(() => rank_1.Rank.parse("a")).toThrowErrorMatchingInlineSnapshot(`""a" is not a valid value for Rank.parse()."`);
    });
    (0, globals_1.it)('throws an error because "" is not a valid string', () => {
        (0, globals_1.expect)(() => rank_1.Rank.parse("")).toThrowErrorMatchingInlineSnapshot(`""" is not a valid value for Rank.parse()."`);
    });
});
(0, globals_1.describe)("Rank#compare()", () => {
    test("Rank.Ace.compare(Rank.King) returns negative integer", () => {
        (0, globals_1.expect)(rank_1.Rank.Ace.compare(rank_1.Rank.King)).toBeLessThan(0);
    });
    test("Rank.Five.compare(Rank.Eight) returns positive integer", () => {
        (0, globals_1.expect)(rank_1.Rank.Five.compare(rank_1.Rank.Eight)).toBeGreaterThan(0);
    });
    test("Rank.Ten.compare(Rank.Ten) returns 0", () => {
        (0, globals_1.expect)(rank_1.Rank.Ten.compare(rank_1.Rank.Ten)).toBe(0);
    });
    test("Rank.King.compare(Rank.Deuce) returns negative integer", () => {
        (0, globals_1.expect)(rank_1.Rank.King.compare(rank_1.Rank.Deuce)).toBeLessThan(0);
    });
});
//# sourceMappingURL=rank.spec.js.map