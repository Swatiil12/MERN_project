const express = require("express");
const Property = require("../models/Property");

const router = express.Router();

// ADD PROPERTY
router.post("/", async (req, res) => {
  try {
    const {
      propertyName,
      location,
      nearbyCollege,
      roomType,
      rent,
      deposit,
      roomsAvailable,
      gender,
      description,
      wifi,
      food,
      parking,
      laundry,
      owner,
    } = req.body;

    const property = new Property({
      propertyName,
      location,
      nearbyCollege,
      roomType,
      rent,
      deposit,
      roomsAvailable,
      gender,
      description,
      wifi,
      food,
      parking,
      laundry,
      owner,
    });

    await property.save();

    res.status(201).json({
      message: "Property added successfully",
      property,
    });
  } catch (error) {
    console.log("Add property error:", error);

    res.status(500).json({
      message: "Failed to add property",
      error: error.message,
    });
  }
});

// GET ALL PROPERTIES FOR STUDENTS
router.get("/", async (req, res) => {
  try {
    const properties = await Property.find()
      .populate("owner", "name email phone")
      .sort({ createdAt: -1 });

    res.json(properties);
  } catch (error) {
    console.log("Fetch properties error:", error);

    res.status(500).json({
      message: "Failed to fetch properties",
      error: error.message,
    });
  }
});

// GET OWNER'S PROPERTIES
router.get("/my-properties/:ownerId", async (req, res) => {
  try {
    const properties = await Property.find({
      owner: req.params.ownerId,
    }).sort({ createdAt: -1 });

    res.json(properties);
  } catch (error) {
    console.log("Fetch owner properties error:", error);

    res.status(500).json({
      message: "Failed to fetch properties",
      error: error.message,
    });
  }
});

// DELETE PROPERTY
router.delete("/:id", async (req, res) => {
  try {
    const deletedProperty = await Property.findByIdAndDelete(
      req.params.id
    );

    if (!deletedProperty) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    res.json({
      message: "Property deleted successfully",
    });
  } catch (error) {
    console.log("Delete property error:", error);

    res.status(500).json({
      message: "Failed to delete property",
      error: error.message,
    });
  }
});

module.exports = router;