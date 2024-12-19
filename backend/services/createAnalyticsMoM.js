const createAnalyticsMoM = (currentReport, previousReport) => {
    const insights = [];

    // Convert Mongoose Maps to JavaScript Maps
    const currentCategories = new Map(currentReport.categories) || new Map();
    const previousCategories = new Map(previousReport.categories) || new Map();

    // Combine all unique category names
    const allCategories = new Set([
        ...currentCategories.keys(),
        ...previousCategories.keys(),
    ]);

    // Ensure there are categories to compare
    if (allCategories.size === 0) {
        return ["No spending data available for comparison."];
    }

    // Compare spending in each category
    allCategories.forEach(category => {
        const currentData = currentCategories.get(category) || { amount: 0 };
        const previousData = previousCategories.get(category) || { amount: 0 };

        const currentAmount = currentData.amount || 0;
        const previousAmount = previousData.amount || 0;

        if (currentAmount > previousAmount) {
            const diff = currentAmount - previousAmount;
            insights.push(`You spent $${diff.toFixed(2)} more than last month on ${category}.`);
        } else if (currentAmount < previousAmount) {
            const diff = previousAmount - currentAmount;
            insights.push(`You spent $${diff.toFixed(2)} less than last month on ${category}.`);
        }

        // Check for new spending habit
        if (currentAmount > 0 && previousAmount === 0) {
            insights.push(`You started spending on ${category} this month with $${currentAmount.toFixed(2)}.`);
        }

        // Check for no spending this month
        if (currentAmount === 0 && previousAmount > 0) {
            insights.push(`You didn't spend anything on ${category} this month. Last month, you spent $${previousAmount.toFixed(2)}.`);
        }
    });

    return insights;
};

module.exports = { createAnalyticsMoM };
