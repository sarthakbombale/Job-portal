const express = require("express");
const router = express.Router();

const { 
  createJob, 
  getJobs, 
  getJobById, 
  updateJob, 
  deleteJob 
} = require("../controllers/jobController");

const { auth, admin } = require("../middleware/authMiddleware");

// Do not cache personalized GET responses: they contain isApplied for the current user.
router.get("/jobs", auth, getJobs);
router.get("/jobs/:id", auth, getJobById);

router.post("/jobs", auth, admin, createJob);
router.put("/jobs/:id", auth, admin, updateJob);
router.delete("/jobs/:id", auth, admin, deleteJob);

module.exports = router;