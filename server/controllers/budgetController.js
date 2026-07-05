const db = require("../config/db");

exports.addBudget = (req, res) => {

    const {
        name,
        category,
        amount,
        period,
        start_date,
        end_date
    } = req.body;

    db.run(
        `INSERT INTO budgets
        (
            user_id,
            name,
            category,
            amount,
            period,
            start_date,
            end_date
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            req.user.id,
            name,
            category,
            amount,
            period,
            start_date,
            end_date
        ],
        function (err) {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Failed to create budget"
                });
            }

            res.status(201).json({
                message: "Budget Created Successfully",
                budgetId: this.lastID
            });

        }
    );

};

// exports.getBudgets = (req, res) => {

//     db.all(
//         `SELECT *
//          FROM budgets
//          WHERE user_id = ?`,
//         [req.user.id],
//         (err, rows) => {

//             if (err) {
//                 return res.status(500).json({
//                     message: "Database Error"
//                 });
//             }

//             res.json(rows);

//         }
//     );

// };

exports.getBudgets = (req, res) => {

    db.all(
        `SELECT *
         FROM budgets
         WHERE user_id = ?`,
        [req.user.id],
        (err, budgets) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (budgets.length === 0) {
                return res.json([]);
            }

            let completed = 0;

            budgets.forEach((budget, index) => {

                db.get(
                    `SELECT COALESCE(SUM(amount),0) AS spent
                     FROM transactions
                     WHERE user_id = ?
                     AND type = 'expense'
                     AND category = ?
                     AND date BETWEEN ? AND ?`,
                    [
                        req.user.id,
                        budget.category,
                        budget.start_date,
                        budget.end_date
                    ],
                    (err, row) => {

                        if (err) {
                            return res.status(500).json({
                                message: "Database Error"
                            });
                        }

                        budgets[index].spent = row.spent;

                        completed++;

                        if (completed === budgets.length) {
                            res.json(budgets);
                        }

                    }
                );

            });

        }
    );

};

exports.updateBudget = (req, res) => {

    const { id } = req.params;

    const {
        name,
        category,
        amount,
        period,
        startDate,
        endDate
    } = req.body;

    db.run(
        `UPDATE budgets
         SET name = ?,
             category = ?,
             amount = ?,
             period = ?,
             start_date = ?,
             end_date = ?
         WHERE id = ? AND user_id = ?`,
        [
            name,
            category,
            amount,
            period,
            startDate,
            endDate,
            id,
            req.user.id
        ],
        function (err) {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Budget not found"
                });
            }

            res.json({
                message: "Budget Updated Successfully"
            });

        }
    );

};

exports.deleteBudget = (req, res) => {

    const { id } = req.params;

    db.run(
        `DELETE FROM budgets
         WHERE id = ? AND user_id = ?`,
        [id, req.user.id],
        function (err) {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Budget not found"
                });
            }

            res.json({
                message: "Budget Deleted Successfully"
            });

        }
    );

};