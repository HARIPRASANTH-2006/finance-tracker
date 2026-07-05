// const express = require("express");
// const router = express.Router();

// //const { addBudget } = require("../controllers/budgetController");
// const {
//     addBudget,
//     getBudgets
// } = require("../controllers/budgetController");
// const { verifyToken } = require("../middleware/authMiddleware");

// router.post("/", verifyToken, addBudget);
// router.get("/", verifyToken, getBudgets);

// module.exports = router;
const express = require("express");
const router = express.Router();

const {
    addBudget,
    getBudgets,
    updateBudget,
    deleteBudget
} = require("../controllers/budgetController");

const { verifyToken } = require("../middleware/authMiddleware");

router.post("/", verifyToken, addBudget);
router.get("/", verifyToken, getBudgets);
router.put("/:id", verifyToken, updateBudget);
router.delete("/:id", verifyToken, deleteBudget);
module.exports = router;