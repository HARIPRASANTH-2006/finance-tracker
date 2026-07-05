
const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.registerUser = (req, res) => {

    const { name, email, password } = req.body;

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],
        (err, row) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (row) {
                return res.status(400).json({
                    message: "Email already exists"
                });
            }

            bcrypt.hash(password, 10, (err, hashedPassword) => {

                if (err) {
                    return res.status(500).json({
                        message: "Error hashing password"
                    });
                }

                db.run(
                    `INSERT INTO users (name, email, password)
                     VALUES (?, ?, ?)`,
                    [name, email, hashedPassword],
                    function (err) {

                        if (err) {
                            return res.status(500).json({
                                message: "Failed to register user"
                            });
                        }

                        res.status(201).json({
                            message: "User Registered Successfully",
                            userId: this.lastID
                        });

                    }
                );

            });

        }
    );

};



exports.loginUser = (req, res) => {

    const { email, password } = req.body;

    console.log(req.body);

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],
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

            bcrypt.compare(password, row.password, (err, isMatch) => {

                if (err) {
                    return res.status(500).json({
                        message: "Error comparing passwords"
                    });
                }

                if (!isMatch) {
                    return res.status(401).json({
                        message: "Invalid Password"
                    });
                }
                console.log("Logging in user:", row.id, row.email);
                const token = jwt.sign(
    {
        id: row.id,
        email: row.email
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    }
);

res.json({
    message: "Login Successful",
    token
});

            });

        }
    );

};