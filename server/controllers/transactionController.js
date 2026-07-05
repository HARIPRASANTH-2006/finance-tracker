// exports.addTransaction = (req, res) => {

//     res.json({
//         message: "Transaction API Working"
//     });

// };
const db = require("../config/db");


exports.addTransaction = (req, res) => {
    console.log("===== ADD TRANSACTION =====");
    console.log(req.body);


    const {
        type,
        amount,
        category,
        payment_method,
        description,
        notes,
        date
    } = req.body;

    console.log(req.body);

    // res.json({
    //     message: "Transaction Data Received",
    //     type,
    //     amount,
    //     category,
    //     payment_method,
    //     description,
    //     notes,
    //     date
    // });
    db.run(
    `INSERT INTO transactions
    (
        user_id,
        type,
        amount,
        category,
        payment_method,
        description,
        notes,
        date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
        req.user.id,
        type,
        amount,
        category,
        payment_method,
        description,
        notes,
        date
    ],
    function (err) {

        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to add transaction"
            });
        }

        res.status(201).json({
            message: "Transaction Added Successfully",
            transactionId: this.lastID
        });

    }
);

};

exports.getRecentTransactions = (req, res) => {

    db.all(
        `SELECT *
         FROM transactions
         WHERE user_id = ?
         ORDER BY date DESC, id DESC
         LIMIT 5`,
        [req.user.id],
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json(rows);
        }
    );
};

// exports.getTransactions = (req, res) => {

//     db.all(
//          "SELECT * FROM transactions WHERE user_id = ?",
//          [req.user.id],
//         (err, rows) => {

//             if (err) {
//                 return res.status(500).json({
//                     message: "Database Error"
//                 });
//             }

//           //  res.json(rows);
//           res.json({
//     items: rows,
//     total: rows.length,
//     page: 1,
//     pageSize: rows.length
// });

//         }
//     );

// };


exports.getTransactions = (req, res) => {

    const { from, to } = req.query;

    let query = `
        SELECT *
        FROM transactions
        WHERE user_id = ?
    `;

    let params = [req.user.id];

    if (from) {
        query += " AND date >= ?";
        params.push(from);
    }

    if (to) {
        query += " AND date <= ?";
        params.push(to);
    }

    query += " ORDER BY date DESC";

    db.all(
        query,
        params,
        (err, rows) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                items: rows,
                total: rows.length,
                page: 1,
                pageSize: rows.length
            });

        }
    );

};


exports.updateTransaction = (req, res) => {

    const { id } = req.params;

    const {
        type,
        amount,
        category,
        payment_method,
        description,
        notes,
        date
    } = req.body;
    console.log("========== UPDATE ==========");
    console.log("req.user =", req.user);
    console.log("id =", id);
    console.log("body =", req.body);

    db.run(
        `UPDATE transactions
         SET type = ?,
             amount = ?,
             category = ?,
             payment_method = ?,
             description = ?,
             notes = ?,
             date = ?
         WHERE id = ? AND user_id = ?`,
        [
            type,
            amount,
            category,
            payment_method,
            description,
            notes,
            date,
            id,
            req.user.id
        ],
        function (err) {
            console.log("Rows changed =", this.changes);

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (this.changes === 0) {
                return res.status(404).json({
                    message: "Transaction not found"
                });
            }

            res.json({
                message: "Transaction Updated Successfully"
            });

        }
    );

};

exports.deleteTransaction = (req, res) => {

    const { id } = req.params;

    db.run(
        `DELETE FROM transactions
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
                    message: "Transaction not found"
                });
            }

            res.json({
                message: "Transaction Deleted Successfully"
            });

        }
    );

};

