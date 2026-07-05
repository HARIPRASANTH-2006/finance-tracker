const db = require("../config/db");

// ============================
// Create Goal
// ============================

exports.addGoal = (req, res) => {

    const user_id = req.user.id;

    const {
        name,
        target_amount,
        current_amount,
        deadline
    } = req.body;

    db.run(
        `INSERT INTO goals
        (user_id, name, target_amount, current_amount, deadline)
        VALUES (?, ?, ?, ?, ?)`,
        [
            user_id,
            name,
            target_amount,
            current_amount,
            deadline
        ],
        function (err) {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.status(201).json({
                message: "Goal Created Successfully",
                goalId: this.lastID
            });

        }
    );

};

// ============================
// Get All Goals
// ============================

exports.getGoals = (req, res) => {

    db.all(
        `SELECT *
         FROM goals
         WHERE user_id = ?
         ORDER BY created_at DESC`,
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

// ============================
// Update Goal
// ============================

exports.updateGoal = (req, res) => {

    const { id } = req.params;

    const {
        name,
        target_amount,
        current_amount,
        deadline
    } = req.body;

    db.run(
        `UPDATE goals
         SET
            name = ?,
            target_amount = ?,
            current_amount = ?,
            deadline = ?
         WHERE id = ? AND user_id = ?`,
        [
            name,
            target_amount,
            current_amount,
            deadline,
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
                    message: "Goal not found"
                });
            }

            res.json({
                message: "Goal Updated Successfully"
            });

        }
    );

};

// ============================
// Delete Goal
// ============================

exports.deleteGoal = (req, res) => {

    const { id } = req.params;

    db.run(
        `DELETE FROM goals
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
                    message: "Goal not found"
                });
            }

            res.json({
                message: "Goal deleted successfully"
            });

        }
    );

};