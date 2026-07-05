const db = require("../config/db");
const bcrypt = require("bcrypt");
exports.getProfile = (req, res) => {

    const userId = req.user.id;

    db.get(
        `SELECT name, email
         FROM users
         WHERE id = ?`,
        [userId],
        (err, row) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (!row) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.json(row);

        }
    );

};

exports.updateProfile = (req, res) => {

    const userId = req.user.id;
    const { name, email } = req.body;

    db.run(
        `UPDATE users
         SET name = ?, email = ?
         WHERE id = ?`,
        [name, email, userId],
        function (err) {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                message: "Profile Updated Successfully"
            });

        }
    );

};

exports.changePassword = (req, res) => {

    const userId = req.user.id;
    const { currentPassword, newPassword } = req.body;

    db.get(
        `SELECT password
         FROM users
         WHERE id = ?`,
        [userId],
        async (err, row) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (!row) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const isMatch = await bcrypt.compare(currentPassword, row.password);

            if (!isMatch) {
                return res.status(400).json({
                    message: "Current password is incorrect"
                });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);

            db.run(
                `UPDATE users
                 SET password = ?
                 WHERE id = ?`,
                [hashedPassword, userId],
                function (err) {

                    if (err) {
                        return res.status(500).json({
                            message: "Database Error"
                        });
                    }

                    res.json({
                        message: "Password updated successfully"
                    });

                }
            );

        }
    );

};

exports.deleteAccount = (req, res) => {

    const userId = req.user.id;

    db.serialize(() => {

        db.run(
            "DELETE FROM transactions WHERE user_id = ?",
            [userId],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        message: "Error deleting transactions"
                    });
                }

            }
        );

        db.run(
            "DELETE FROM budgets WHERE user_id = ?",
            [userId],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        message: "Error deleting budgets"
                    });
                }

            }
        );

        db.run(
            "DELETE FROM goals WHERE user_id = ?",
            [userId],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        message: "Error deleting goals"
                    });
                }

            }
        );

        db.run(
            "DELETE FROM users WHERE id = ?",
            [userId],
            function (err) {

                if (err) {
                    return res.status(500).json({
                        message: "Error deleting account"
                    });
                }

                res.json({
                    message: "Account deleted successfully"
                });

            }
        );

    });

};