// const express = require("express");
// const router = express.Router();

// //const reportController = require("../controllers/reportController");
// const reportController = require("../controllers/dashboardController");
// const verifyToken = require("../middleware/authMiddleware");

// router.get("/", verifyToken, reportController.getReportSummary);

// module.exports = router;

// const express = require("express");
// const router = express.Router();

// const reportController = require("../controllers/reportController");
// const verifyToken = require("../middleware/authMiddleware");

// router.get("/", verifyToken, reportController.getReportSummary);

// module.exports = router;

const express = require("express");
const router = express.Router();

const reportController = require("../controllers/reportController");
const { verifyToken } = require("../middleware/authMiddleware");

router.get("/", verifyToken, reportController.getReportSummary);

module.exports = router;