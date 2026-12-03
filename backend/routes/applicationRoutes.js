const express = require("express");
const router = express.Router();

const { applyJob, getUserApplications, getApplicants, updateStatus } = require("../controllers/applicationController");
const { auth, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.post("/apply/:jobId", auth, (req, res, next) => {
  upload.single("resume")(req, res, (err) => {
    if (!err) return next();

    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ msg: "Resume must be 5 MB or smaller" });
    }

    return res.status(400).json({ msg: err.message || "Invalid resume upload" });
  });
}, applyJob);

router.get("/user-applications", auth, getUserApplications);
router.get("/applicants/:jobId", auth, admin, getApplicants);
router.put("/applications/:appId/status", auth, admin, updateStatus);

module.exports = router;