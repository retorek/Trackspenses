const createAnalyticsM = (report) => {
    const insights = [];
    
    // Convert Mongoose Map to JavaScript Map
    const categories = new Map(report.categories || []);
    
    // Ensure there are categories to analyze
    if (categories.size === 0) {
        return ["No spending data available for this month."];
    }
    
    // Analyze spending for each category
    categories.forEach((data, category) => {
        const { amount, percentage } = data;

        if (amount > 0) {
            insights.push(`You spent $${amount.toFixed(2)} (${percentage.toFixed(2)}% of total spending) on ${category}.`);
        }
    });

    return insights;
};

module.exports = { createAnalyticsM };
