const db = require("../config/db");

exports.getAnalytics = async (req, res) => {

    const user_id = req.user.id;
    // console.log("Logged in user:", req.user.id);

    try {
        console.log("Logged in user:", req.user.id);
        const totalIncome = await new Promise((resolve, reject) => {

    db.get(
        // console.log("Logged in user:", req.user.id);
        `SELECT IFNULL(SUM(amount), 0) AS total
         FROM transactions
         WHERE user_id = ?
         AND type = 'income'`,
        [user_id],
        (err, row) => {

            if (err) reject(err);
            else resolve(row.total);

        }
    );

});

const totalExpense = await new Promise((resolve, reject) => {

    db.get(
        `SELECT IFNULL(SUM(amount), 0) AS total
         FROM transactions
         WHERE user_id = ?
         AND type = 'expense'`,
        [user_id],
        (err, row) => {

            if (err) reject(err);
            else resolve(row.total);

        }
    );

});

const expenseByCategory = await new Promise((resolve, reject) => {

    db.all(
        `SELECT
            category,
            SUM(amount) AS amount
         FROM transactions
         WHERE user_id = ?
         AND type = 'expense'
         GROUP BY category`,
        [user_id],
        (err, rows) => {

            if (err) reject(err);
            else resolve(rows);

        }
    );

});

const spendingTrend = await new Promise((resolve, reject) => {

    db.all(
        `SELECT
            strftime('%Y-%m', date) AS month,
            SUM(amount) AS amount
         FROM transactions
         WHERE user_id = ?
         AND type = 'expense'
         GROUP BY strftime('%Y-%m', date)
         ORDER BY month`,
        [user_id],
        (err, rows) => {

            if (err) reject(err);
            else resolve(rows);

        }
    );

});

const budgetUtilization = await new Promise((resolve, reject) => {

    db.all(
        `
        SELECT
            b.name,
            IFNULL(SUM(t.amount), 0) AS used,
            b.amount AS total

        FROM budgets b

        LEFT JOIN transactions t
            ON b.category = t.category
            AND b.user_id = t.user_id
            AND t.type = 'expense'

        WHERE b.user_id = ?

        GROUP BY b.id
        `,
        [user_id],
        (err, rows) => {

            if (err) reject(err);
            else resolve(rows);

        }
    );

});

const topCategories = await new Promise((resolve, reject) => {

    db.all(
        `
        SELECT
            category,
            SUM(amount) AS amount

        FROM transactions

        WHERE user_id = ?
        AND type = 'expense'

        GROUP BY category

        ORDER BY amount DESC

        LIMIT 5
        `,
        [user_id],
        (err, rows) => {

            if (err) reject(err);
            else resolve(rows);

        }
    );

});

const savingsTrend = await new Promise((resolve, reject) => {

    db.all(
        `
        SELECT
            strftime('%Y-%m', date) AS month,

            SUM(
                CASE
                    WHEN type = 'income' THEN amount
                    WHEN type = 'expense' THEN -amount
                END
            ) AS amount

        FROM transactions

        WHERE user_id = ?

        GROUP BY strftime('%Y-%m', date)

        ORDER BY month
        `,
        [user_id],
        (err, rows) => {

            if (err) reject(err);
            else resolve(rows);

        }
    );

});

return res.json({

    incomeVsExpense: [
        {
            month: "All",
            income: totalIncome,
            expense: totalExpense,
        }
    ],

    spendingTrend,

    expenseByCategory,

    savingsTrend,

    budgetUtilization,

    topCategories,

});

    } catch (err) {

        return res.status(500).json({
            message: "Database Error"
        });

    }

};

