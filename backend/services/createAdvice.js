// Step 2 of the analytics: turn the facts into advice with fixed rules.
// Each piece of advice carries the fact it is based on, and the same data
// always gives the same advice.

// Categories where the user can realistically spend less.
// Any category that is not listed as essential or saving is considered optional.
const ESSENTIAL_CATEGORIES = ["Bills", "Utilities", "Health", "Groceries", "Transport"];
const SAVING_CATEGORIES = ["Savings", "Investment"];

// Thresholds of the rules
const MIN_EXPENSES = 3; // below this there is not enough data
const RISE_AMOUNT = 20; // a category rise must be at least $20...
const RISE_PERCENT = 25; // ...and at least 25%
const NEW_SPENDING = 50; // new optional category worth mentioning
const DOMINANT_SHARE = 40; // one category taking 40% or more
const LOWER_PERCENT = 10; // total spending down by 10% or more

const money = (value) =>
    Math.abs(value).toLocaleString("en-US", { style: "currency", currency: "USD" });
const percent = (value) => `${Math.round(Math.abs(value))}%`;
const isOptional = (name) =>
    !ESSENTIAL_CATEGORIES.includes(name) && !SAVING_CATEGORIES.includes(name);

// level: "warning" | "tip" | "good" | "info"
const createAdvice = (facts) => {
    const advice = [];
    const add = (level, title, text, fact) => advice.push({ level, title, text, fact });
    const { period, balance, remaining, categories } = facts;

    // 1. Balance
    if (balance <= 0) {
        add(
            "warning",
            "Your balance is empty",
            "Check that your balance is up to date, and postpone optional purchases.",
            `Current balance: ${balance < 0 ? "-" : ""}${money(balance)}`
        );
    } else if (remaining !== null && remaining > balance) {
        add(
            "warning",
            "Your balance may run out this month",
            "The spending still expected this month is higher than your balance. Reduce optional spending until the month ends.",
            `Expected spending until month end: ${money(remaining)}. Current balance: ${money(balance)}`
        );
    }

    // 2. Not enough data for the other conclusions
    if (facts.count < MIN_EXPENSES) {
        add(
            "info",
            "Not enough data yet",
            "Record your expenses as they happen to receive more precise advice.",
            `Expenses recorded so far in ${period.month}: ${facts.count}`
        );
    }

    // Categories already covered by an advice, so none is mentioned twice
    const mentioned = new Set();

    // 3. Optional categories that rose sharply (the two biggest rises)
    const rises = categories
        .filter(
            (c) =>
                isOptional(c.name) &&
                c.previous > 0 &&
                c.change >= RISE_AMOUNT &&
                (c.change / c.previous) * 100 >= RISE_PERCENT
        )
        .sort((a, b) => b.change - a.change)
        .slice(0, 2);

    for (const c of rises) {
        mentioned.add(c.name);
        add(
            "tip",
            `${c.name} spending is up`,
            `A monthly limit of about ${money(c.previousFull)} would bring it back to last month's level.`,
            `${money(c.amount)} so far, against ${money(c.previous)} by the same day last month (+${percent((c.change / c.previous) * 100)})`
        );
    }

    // 4. Optional category that did not exist last month
    if (facts.previousSpent !== null) {
        for (const c of categories) {
            if (isOptional(c.name) && c.previousFull === 0 && c.amount >= NEW_SPENDING) {
                mentioned.add(c.name);
                add(
                    "tip",
                    `New spending: ${c.name}`,
                    "Decide whether this is a one-time purchase or a habit you want to budget for.",
                    `${money(c.amount)} this month, nothing in ${period.previousMonth}`
                );
            }
        }
    }

    // 5. One optional category dominates
    const top = categories[0];
    if (
        facts.count >= MIN_EXPENSES &&
        top &&
        isOptional(top.name) &&
        !mentioned.has(top.name) &&
        top.share >= DOMINANT_SHARE
    ) {
        add(
            "tip",
            `${top.name} is your main expense`,
            "Cutting back here has the biggest effect on your total.",
            `${top.name} is ${percent(top.share)} of your spending (${money(top.amount)})`
        );
    }

    // 6. Good news (only with enough data to be trustworthy)
    if (facts.count >= MIN_EXPENSES && facts.changePercent !== null && facts.changePercent <= -LOWER_PERCENT) {
        add(
            "good",
            "You are spending less",
            "Keep going, and consider moving the difference to your savings.",
            `${money(facts.change)} less than by the same day last month (-${percent(facts.changePercent)})`
        );
    }

    // 7. Nothing to report
    if (advice.length === 0) {
        add(
            "good",
            "Nothing unusual",
            "Your spending shows no worrying change.",
            `Spent so far in ${period.month}: ${money(facts.spent)}`
        );
    }

    return advice;
};

module.exports = { createAdvice };
