
const express = require("express");
const router = express.Router();

const Lead = require("../models/Lead");
const protect = require("../middleware/authMiddleware");

// All lead routes require admin login
router.use(protect);

// Get all leads
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new lead

router.post("/", async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            source,
            notes,
            followUpDate
        } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const newLead = await Lead.create({
            name,
            email,
            phone,
            source,
            notes,
            followUpDate: followUpDate || null
        });

        res.status(201).json(newLead);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update lead status
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["New", "Contacted", "Converted"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid lead status" });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.status(200).json(lead);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete lead
router.delete("/:id", async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.status(200).json({ message: "Lead deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
