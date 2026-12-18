const express = require("express");
const Enquiry = require("../models/Enquiry");

const router = express.Router();

// SEND ENQUIRY
router.post("/", async (req, res) => {
  try {
    const {
      student,
      owner,
      property,
      message,
    } = req.body;

    // Check if student already has a pending enquiry
    // for this property
    const existingEnquiry = await Enquiry.findOne({
      student,
      property,
      status: "pending",
    });

    if (existingEnquiry) {
      return res.status(400).json({
        message:
          "You already have a pending enquiry for this property.",
      });
    }

    const enquiry = new Enquiry({
      student,
      owner,
      property,
      message,
    });

    await enquiry.save();

    res.status(201).json({
      message: "Enquiry sent successfully",
      enquiry,
    });
  } catch (error) {
    console.log("Send enquiry error:", error);

    res.status(500).json({
      message: "Failed to send enquiry",
      error: error.message,
    });
  }
});

// GET ALL ENQUIRIES FOR OWNER
router.get("/owner/:ownerId", async (req, res) => {
  try {
    const enquiries = await Enquiry.find({
      owner: req.params.ownerId,
    })
      .populate("student", "name email phone")
      .populate(
        "property",
        "propertyName location nearbyCollege rent roomType"
      )
      .sort({ createdAt: -1 });

    res.json(enquiries);
  } catch (error) {
    console.log("Fetch owner enquiries error:", error);

    res.status(500).json({
      message: "Failed to fetch enquiries",
      error: error.message,
    });
  }
});

// GET ALL ENQUIRIES FOR STUDENT
router.get("/student/:studentId", async (req, res) => {
  try {
    const enquiries = await Enquiry.find({
      student: req.params.studentId,
    })
      .populate("owner", "name email phone")
      .populate(
        "property",
        "propertyName location nearbyCollege rent roomType"
      )
      .sort({ createdAt: -1 });

    res.json(enquiries);
  } catch (error) {
    console.log("Fetch student enquiries error:", error);

    res.status(500).json({
      message: "Failed to fetch enquiries",
      error: error.message,
    });
  }
});

// UPDATE ENQUIRY STATUS
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Invalid enquiry status",
      });
    }

    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!enquiry) {
      return res.status(404).json({
        message: "Enquiry not found",
      });
    }

    res.json({
      message: "Enquiry status updated successfully",
      enquiry,
    });
  } catch (error) {
    console.log("Update enquiry status error:", error);

    res.status(500).json({
      message: "Failed to update enquiry status",
      error: error.message,
    });
  }
});

module.exports = router;