// Step 1 of the analytics: calculate facts from the user's expenses.
// No guessing here: every number comes directly from the saved data.
// (Step 2, the advice, is in createAdvice.js.)

// Money put aside is not "spending": it is reported separately
const SAVING_CATEGORIES = ["Savings", "Investment"];
// Paid once a month: they must not be multiplied when projecting the month
const MONTHLY_CATEGORIES = ["Bills", "Utilities"];

// A projection needs enough of the month to be meaningful
const MIN_DAYS_FOR_PROJECTION = 7;
const MIN_EXPENSES_FOR_PROJECTION = 3;

// Expense dates are stored at midnight UTC, so all date handling is done in UTC
const startOfMonth = (year, month) => new Date(Date.UTC(year, month, 1));
const daysInMonth = (year, month) => new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
const monthName = (date) =>
    date.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

const round = (value) => Math.round(value * 100) / 100;
const sum = (expenses) => expenses.reduce((total, expense) => total + expense.amount, 0);
const isSaving = (expense) => SAVING_CATEGORIES.includes(expense.category);

// Dates needed from the database: the previous month and the current one
const getAnalyticsRange = (now) => ({
    from: startOfMonth(now.getFullYear(), now.getMonth() - 1),
    to: startOfMonth(now.getFullYear(), now.getMonth() + 1), // excluded
});

// Returns the facts, or null when there is no expense in the two months
const createAnalytics = (expenses, balance, now = new Date()) => {
    if (expenses.length === 0) return null;

    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();
    const monthStart = startOfMonth(year, month);
    const previousStart = startOfMonth(year, month - 1);
    const monthDays = daysInMonth(year, month);
    const previousDays = daysInMonth(previousStart.getUTCFullYear(), previousStart.getUTCMonth());

    // Fair comparison: the same number of days in both months.
    // On the last day of the month, both months are compared in full.
    const comparedDays = today >= monthDays ? previousDays : Math.min(today, previousDays);

    const current = expenses.filter((expense) => expense.date >= monthStart);
    const previous = expenses.filter((expense) => expense.date < monthStart);
    const spending = (list) => list.filter((expense) => !isSaving(expense));

    // Expenses dated after today are "upcoming"
    const soFar = spending(current).filter((expense) => expense.date.getUTCDate() <= today);
    const upcoming = spending(current).filter((expense) => expense.date.getUTCDate() > today);
    const previousSamePeriod = spending(previous).filter(
        (expense) => expense.date.getUTCDate() <= comparedDays
    );
    const previousFull = spending(previous);

    const spent = sum(soFar);
    // Without any expense last month there is nothing to compare with
    const hasPrevious = previousFull.length > 0;
    const previousSpent = hasPrevious ? sum(previousSamePeriod) : null;
    const change = hasPrevious ? spent - previousSpent : null;
    const changePercent = previousSpent > 0 ? (change / previousSpent) * 100 : null;

    // Projection: monthly payments are counted once, the rest continues at the same daily pace
    let projected = null;
    if (today >= MIN_DAYS_FOR_PROJECTION && soFar.length >= MIN_EXPENSES_FOR_PROJECTION) {
        const monthly = sum(soFar.filter((e) => MONTHLY_CATEGORIES.includes(e.category)));
        const daily = spent - monthly;
        projected = monthly + (daily / today) * monthDays + sum(upcoming);
    }

    // Money still expected to leave the balance before the end of the month
    // (expenses already recorded have already been removed from the balance)
    const remaining = projected === null ? null : Math.max(projected - spent - sum(upcoming), 0);

    // How many days the balance lasts at this month's projected daily pace
    let runwayDays = null;
    if (projected > 0) {
        runwayDays = balance > 0 ? Math.floor(balance / (projected / monthDays)) : 0;
    }

    // One line per spending category
    const names = new Set([...soFar, ...previousFull].map((expense) => expense.category));
    const categories = [...names]
        .map((name) => {
            const ofName = (list) => sum(list.filter((expense) => expense.category === name));
            const amount = ofName(soFar);
            const before = hasPrevious ? ofName(previousSamePeriod) : null;
            return {
                name,
                amount: round(amount),
                share: spent > 0 ? round((amount / spent) * 100) : 0,
                previous: before === null ? null : round(before),
                previousFull: round(ofName(previousFull)),
                change: before === null ? null : round(amount - before),
            };
        })
        .sort((a, b) => b.amount - a.amount || b.previousFull - a.previousFull);

    const largest = soFar.reduce(
        (max, expense) => (!max || expense.amount > max.amount ? expense : max),
        null
    );

    const optional = (value) => (value === null ? null : round(value));

    return {
        period: {
            month: monthName(monthStart),
            previousMonth: monthName(previousStart),
            day: today,
            comparedDays,
        },
        count: soFar.length,
        spent: round(spent),
        previousSpent: optional(previousSpent),
        change: optional(change),
        changePercent: optional(changePercent),
        dailyAverage: round(spent / today),
        upcoming: round(sum(upcoming)),
        projected: optional(projected),
        remaining: optional(remaining),
        balance: round(balance),
        runwayDays,
        setAside: round(sum(current.filter(isSaving))),
        largest: largest && {
            category: largest.category,
            description: largest.description,
            amount: round(largest.amount),
            date: largest.date,
        },
        categories,
    };
};

module.exports = { createAnalytics, getAnalyticsRange };
