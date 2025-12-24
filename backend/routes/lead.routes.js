import { exportLeadsToExcel } from "../utils/exportExcel.js";
import express from "express";
import Lead from "../models/Lead.js";
import auth from "../middleware/auth.js";

const router = express.Router(); // ✅ THIS WAS MISSING

// Add new lead
router.post("/", auth, async (req, res) => {
  try {
    console.log("CREATE LEAD BODY:", req.body);

    const lead = await Lead.create(req.body);
    res.json(lead);
  } catch (err) {
    console.error("ADD LEAD ERROR:", err); // 🔥 THIS LINE
    res.status(500).json({
      msg: "Failed to create lead",
      error: err.message,
    });
  }
});



// Get all leads
router.get("/", auth, async (req, res) => {
  try {
    const leads = await Lead.find();
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to fetch leads" });
  }
});
// Export leads to Excel
router.get("/export/excel", auth, async (req, res) => {
  try {
    const leads = await Lead.find();
    await exportLeadsToExcel(leads, res);
  } catch (err) {
    console.error("Excel export error:", err);
    res.status(500).json({ msg: "Excel export failed" });
  }
});


// Update lead status
router.patch("/:id/status", auth, async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(lead);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Failed to update status" });
  }
});

// Update lead result (Won / Lost)
router.patch("/:id/result", auth, async (req, res) => {
  try {
    console.log("UPDATE RESULT BODY:", req.body); // debug

    const { result } = req.body;

    if (!["Won", "Lost"].includes(result)) {
      return res.status(400).json({ msg: "Invalid result value" });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { result },
      { new: true }
    );

    res.json(lead);
  } catch (err) {
    console.error("UPDATE RESULT ERROR:", err);
    res.status(500).json({ msg: "Failed to update result" });
  }
});


export default router;
