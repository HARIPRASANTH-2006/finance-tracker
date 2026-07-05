const express = require("express");
const router = express.Router();

const {
    addGoal,
    getGoals,
    updateGoal,
    deleteGoal
} = require("../controllers/goalController");

const { verifyToken } = require("../middleware/authMiddleware");

router.post("/", verifyToken, addGoal);
router.get("/", verifyToken, getGoals);
router.put("/:id", verifyToken, updateGoal);
router.delete("/:id", verifyToken, deleteGoal);
module.exports = router;
