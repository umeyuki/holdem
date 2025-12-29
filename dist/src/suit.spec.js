"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const suit_1 = require("./suit");
(0, globals_1.describe)("Suit.parse()", () => {
    (0, globals_1.it)('parses "s" into Suit.Spade', () => {
        (0, globals_1.expect)(suit_1.Suit.parse("s")).toBe(suit_1.Suit.Spade);
    });
    (0, globals_1.it)('parses "h" into Suit.Heart', () => {
        (0, globals_1.expect)(suit_1.Suit.parse("h")).toBe(suit_1.Suit.Heart);
    });
    (0, globals_1.it)('parses "d" into Suit.Diamond', () => {
        (0, globals_1.expect)(suit_1.Suit.parse("d")).toBe(suit_1.Suit.Diamond);
    });
    (0, globals_1.it)('parses "c" into Suit.Club', () => {
        (0, globals_1.expect)(suit_1.Suit.parse("c")).toBe(suit_1.Suit.Club);
    });
    (0, globals_1.it)('throws an error because "S" is not a valid string', () => {
        (0, globals_1.expect)(() => suit_1.Suit.parse("S")).toThrowErrorMatchingInlineSnapshot(`""S" is not a valid value for Suit.parse()."`);
    });
    (0, globals_1.it)('throws an error because "" is not a valid string', () => {
        (0, globals_1.expect)(() => suit_1.Suit.parse("")).toThrowErrorMatchingInlineSnapshot(`""" is not a valid value for Suit.parse()."`);
    });
});
(0, globals_1.describe)("Suit#compare()", () => {
    (0, globals_1.test)("Suit.Spade.compare(Suit.Heart) returns negative integer", () => {
        (0, globals_1.expect)(suit_1.Suit.Spade.compare(suit_1.Suit.Heart)).toBeLessThan(0);
    });
    (0, globals_1.test)("Suit.Club.compare(Suit.Heart) returns positive integer", () => {
        (0, globals_1.expect)(suit_1.Suit.Club.compare(suit_1.Suit.Heart)).toBeGreaterThan(0);
    });
    (0, globals_1.test)("Suit.Heart.compare(Suit.Heart) returns 0", () => {
        (0, globals_1.expect)(suit_1.Suit.Heart.compare(suit_1.Suit.Heart)).toBe(0);
    });
});
//# sourceMappingURL=suit.spec.js.map