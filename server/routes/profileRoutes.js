// const express = require("express");
// const router = express.Router();

// const profileController = require("../controllers/profileController");
// const verifyToken = require("../middleware/authMiddleware");

// router.get("/", verifyToken, profileController.getProfile);

// module.exports = router;
const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profileController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", verifyToken, profileController.getProfile);
router.put("/", verifyToken, profileController.updateProfile);
router.put("/password", verifyToken, profileController.changePassword);
router.delete("/", verifyToken, profileController.deleteAccount);
module.exports = router;