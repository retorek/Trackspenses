const categorize = (expenses) => {
    const categories = {}

    var totalSpent = 0;
    expenses.forEach(expense => {
        totalSpent += expense.amount
    })

    expenses.forEach(expense => {
        const {category, amount} = expense;

        if(!categories[category]){
            categories[category] = {
                amount: 0,
                percentage: 0
            };
        }
        categories[category].amount += amount;
    });

    for (const category in categories) {
        categories[category].percentage = ((categories[category].amount / totalSpent) * 100).toFixed(2);
    }

    return categories;
}

module.exports = {categorize};