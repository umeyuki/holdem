"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const card_1 = require("./card");
const card_set_1 = require("./card-set");
const rank_1 = require("./rank");
const suit_1 = require("./suit");
(0, globals_1.describe)("CardSet.empty()", () => {
    (0, globals_1.it)("returns a CardSet that is empty", () => {
        (0, globals_1.expect)(card_set_1.CardSet.empty()).toEqual(card_set_1.CardSet.from([]));
    });
});
(0, globals_1.describe)("CardSet.full()", () => {
    (0, globals_1.it)("is a CardSet that has every card", () => {
        const expected = [];
        for (const rank of [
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
        ]) {
            for (const suit of [suit_1.Suit.Spade, suit_1.Suit.Heart, suit_1.Suit.Diamond, suit_1.Suit.Club]) {
                expected.push(new card_1.Card(rank, suit));
            }
        }
        (0, globals_1.expect)(card_set_1.CardSet.full()).toEqual(card_set_1.CardSet.from(expected));
    });
});
(0, globals_1.describe)("CardSet.parse()", () => {
    test('CardSet.parse("AsKcQhJd") returns CardSet<AsQhJdKc>', () => {
        (0, globals_1.expect)(card_set_1.CardSet.parse("AsKcQhJd")).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]));
    });
    test('CardSet.parse("") returns CardSet<AsQhJdKc>', () => {
        (0, globals_1.expect)(card_set_1.CardSet.parse("")).toEqual(card_set_1.CardSet.empty());
    });
    test('CardSet.parse("AsKC") throws an error because it\'s not a valid string', () => {
        (0, globals_1.expect)(() => card_set_1.CardSet.parse("AsKC")).toThrowErrorMatchingInlineSnapshot(`""AsKC".substring(2, 4) is not a valid CardString."`);
    });
    test('CardSet.parse("AsKcqh") throws an error because it\'s not a valid string', () => {
        (0, globals_1.expect)(() => card_set_1.CardSet.parse("AsKcqh")).toThrowErrorMatchingInlineSnapshot(`""AsKcqh".substring(4, 6) is not a valid CardString."`);
    });
    test('CardSet.parse("AKs") throws an error because it\'s not a valid string', () => {
        (0, globals_1.expect)(() => card_set_1.CardSet.parse("AKs")).toThrowErrorMatchingInlineSnapshot(`""AKs".substring(0, 2) is not a valid CardString."`);
    });
    test('CardSet.parse("44") throws an error because it\'s not a valid string', () => {
        (0, globals_1.expect)(() => card_set_1.CardSet.parse("44")).toThrowErrorMatchingInlineSnapshot(`""44".substring(0, 2) is not a valid CardString."`);
    });
    test('CardSet.parse("As+") throws an error because it\'s not a valid string', () => {
        (0, globals_1.expect)(() => card_set_1.CardSet.parse("As+")).toThrowErrorMatchingInlineSnapshot(`""As+".substring(2, 4) is not a valid CardString."`);
    });
});
(0, globals_1.describe)("CardSet#size", () => {
    test("CardSet<AsQhJdKc>.size is 4", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).size).toBe(4);
    });
    test("CardSet<As>.size is 1", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade)]).size).toBe(1);
    });
    test("CardSet.full().size is 52", () => {
        (0, globals_1.expect)(card_set_1.CardSet.full().size).toBe(52);
    });
});
(0, globals_1.describe)("CardSet#at()", () => {
    test("CardSet<AsQhJdKc>.at(2) is Card<Qh>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ])
            .at(2)
            ?.equals(new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart))).toBe(true);
    });
    test("CardSet<AsQhJdKc>.at(4) is null because it's out of the bounds", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).at(4)).toBe(null);
    });
});
(0, globals_1.describe)("CardSet#has()", () => {
    test("CardSet<AsQhJdKc>.has(Card<Qh>) returns true", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).has(new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart))).toBe(true);
    });
    test("CardSet<AsQhJdKc>.has(Card<Ah>) returns false", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).has(new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Heart))).toBe(false);
    });
    test("CardSet<AsQhJdKc>.has(CardSet<Qh>) returns true", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).has(card_set_1.CardSet.from([new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart)]))).toBe(true);
    });
    test("CardSet<AsQhJdKc>.has(CardSet<Ah>) returns false", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).has(card_set_1.CardSet.from([new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Heart)]))).toBe(false);
    });
    test("CardSet<AsQhJdKc>.has(CardSet.empty()) returns true", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).has(card_set_1.CardSet.empty())).toBe(true);
    });
    test("CardSet.full().has(CardSet<AsQhJdKc>) returns true", () => {
        (0, globals_1.expect)(card_set_1.CardSet.full().has(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
        ]))).toBe(true);
    });
    test("CardSet.full().has(CardSet.full()) returns true", () => {
        (0, globals_1.expect)(card_set_1.CardSet.full().has(card_set_1.CardSet.full())).toBe(true);
    });
    test("CardSet.empty().has(CardSet.empty()) returns true", () => {
        (0, globals_1.expect)(card_set_1.CardSet.empty().has(card_set_1.CardSet.empty())).toBe(true);
    });
});
(0, globals_1.describe)("CardSet#added()", () => {
    test("CardSet<AsQhJdKc>.added(CardSet<AhQsJcKd>) returns CardSet<AsAhQsQhJdJcKdKc>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).added(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Club),
        ]))).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Club),
        ]));
    });
    test("CardSet<AsQhJdKc>.added(Card<2c>) returns CardSet<AsQhJdKc2c>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).added(new card_1.Card(rank_1.Rank.Deuce, suit_1.Suit.Club))).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
            new card_1.Card(rank_1.Rank.Deuce, suit_1.Suit.Club),
        ]));
    });
    test("CardSet<AsQhJdKc>.added(CardSet.full()) returns CardSet.full()", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).added(card_set_1.CardSet.full())).toEqual(card_set_1.CardSet.full());
    });
    test("CardSet<AsQhJdKc>.added(CardSet.empty()) returns CardSet<AsQhJdKc>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).added(card_set_1.CardSet.empty())).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]));
    });
    test("CardSet.full().added(CardSet.full()) returns CardSet.full()", () => {
        (0, globals_1.expect)(card_set_1.CardSet.full().added(card_set_1.CardSet.full())).toEqual(card_set_1.CardSet.full());
    });
    test("CardSet.empty().added(CardSet.empty()) returns CardSet.empty()", () => {
        (0, globals_1.expect)(card_set_1.CardSet.empty().added(card_set_1.CardSet.empty())).toEqual(card_set_1.CardSet.empty());
    });
});
(0, globals_1.describe)("CardSet#removed()", () => {
    test("CardSet<AsQhJdKc>.removed(CardSet<JdKc>) returns CardSet<AsQh>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).removed(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
        ]))).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
        ]));
    });
    test("CardSet<AsQhJdKc>.removed(Card<Kc>) returns CardSet<AsQhJd>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).removed(new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club))).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
        ]));
    });
    test("CardSet<AsQhJdKc>.removed(CardSet<KdJc>) returns CardSet<AsQhJdKc>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).removed(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Club),
        ]))).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]));
    });
    test("CardSet<AsQhJdKc>.removed(CardSet.full()) returns CardSet.empty()", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).removed(card_set_1.CardSet.full())).toEqual(card_set_1.CardSet.empty());
    });
    test("CardSet<AsQhJdKc>.removed(CardSet.empty()) returns CardSet<AsQhJdKc>", () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).removed(card_set_1.CardSet.empty())).toEqual(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]));
    });
    test("CardSet.full().removed(CardSet.full()) returns CardSet.empty()", () => {
        (0, globals_1.expect)(card_set_1.CardSet.full().removed(card_set_1.CardSet.full())).toEqual(card_set_1.CardSet.empty());
    });
    test("CardSet.empty().removed(CardSet.empty()) returns CardSet.empty()", () => {
        (0, globals_1.expect)(card_set_1.CardSet.empty().removed(card_set_1.CardSet.empty())).toEqual(card_set_1.CardSet.empty());
    });
});
(0, globals_1.describe)("CardSet#format()", () => {
    test('CardSet<AsQhJdKc>.format() returns "AsKcQhJd"', () => {
        (0, globals_1.expect)(card_set_1.CardSet.from([
            new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
            new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
            new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
            new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        ]).format()).toBe("AsKcQhJd");
    });
    test('CardSet.empty().format() returns ""', () => {
        (0, globals_1.expect)(card_set_1.CardSet.empty().format()).toBe("");
    });
});
test("CardSet is iterable and iterates on each card", () => {
    const cardSet = card_set_1.CardSet.from([
        new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
        new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
        new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
    ]);
    const cards = [];
    for (const card of cardSet) {
        cards.push(card);
    }
    (0, globals_1.expect)(cards).toEqual([
        new card_1.Card(rank_1.Rank.Ace, suit_1.Suit.Spade),
        new card_1.Card(rank_1.Rank.King, suit_1.Suit.Club),
        new card_1.Card(rank_1.Rank.Queen, suit_1.Suit.Heart),
        new card_1.Card(rank_1.Rank.Jack, suit_1.Suit.Diamond),
    ]);
});
//# sourceMappingURL=card-set.spec.js.map