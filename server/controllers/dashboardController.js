const db = require("../config/db");

exports.getDashboardSummary = (req, res) => {
   
    const userId = req.user.id;

    db.all(
        `SELECT type, amount
         FROM transactions
         WHERE user_id = ?`,
        [userId],
        (err, rows) => {
            console.log(rows);
            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            let totalIncome = 0;
            let totalExpense = 0;

            rows.forEach(transaction => {

                console.log(transaction);

    if (transaction.type === "income") {
        totalIncome += Number(transaction.amount);
    } else if (transaction.type === "expense") {
        totalExpense += Number(transaction.amount);
    }

            });

            const currentBalance = totalIncome - totalExpense;
            const savings = currentBalance;

            res.json({
                currentBalance,
                totalIncome,
                totalExpense,
                savings
            });

        }
    );

};


exports.getReportSummary = (req, res) => {
   
    const userId = req.user.id;

    db.all(
        `SELECT type, amount
         FROM transactions
         WHERE user_id = ?`,
        [userId],
        (err, rows) => {
            console.log(rows);
            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            let totalIncome = 0;
            let totalExpense = 0;

            rows.forEach(transaction => {

                console.log(transaction);

    if (transaction.type === "income") {
        totalIncome += Number(transaction.amount);
    } else if (transaction.type === "expense") {
        totalExpense += Number(transaction.amount);
    }

            });

            const currentBalance = totalIncome - totalExpense;
            const savings = currentBalance;

            res.json({
    income: totalIncome,
    expense: totalExpense,
    balance: currentBalance,
    savings
});

        }
    );

};