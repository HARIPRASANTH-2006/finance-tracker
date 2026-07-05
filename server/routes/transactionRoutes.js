// const express = require("express");
// const router = express.Router();

// // const {
// //     addTransaction
// // } = require("../controllers/transactionController");
// const {
//     addTransaction,
//     getTransactions
// } = require("../controllers/transactionController");

// const { verifyToken } = require("../middleware/authMiddleware");

// router.post("/", verifyToken, addTransaction);
// router.get("/", verifyToken, getTransactions);

// module.exports = router;

const express = require("express");
const router = express.Router();

const {
    addTransaction,
    getTransactions,
    getRecentTransactions,
    updateTransaction,
    deleteTransaction
} = require("../controllers/transactionController");

const { verifyToken } = require("../middleware/authMiddleware");

router.post("/", verifyToken, addTransaction);
router.get("/recent", verifyToken, getRecentTransactions);
router.get("/", verifyToken, getTransactions);
router.put("/:id", verifyToken, updateTransaction);
router.delete("/:id", verifyToken, deleteTransaction);

module.exports = router;