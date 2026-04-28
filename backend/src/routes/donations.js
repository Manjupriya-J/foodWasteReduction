// src/routes/donations.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const router = express.Router();

const { auth, requireRole } = require("../middleware/auth");
const {
  createDonation,
  getNearby,
  reserveDonation,
} = require("../controllers/donationController");
const upload = require("../config/multer");

// Validation error handler middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

/**
 * @route   POST /api/donations
 * @desc    Create a new donation (donors only)
 * @access  Private
 */
router.post(
  "/",
  auth,
  requireRole("donor"),
  upload.single("image"), // multer handles image upload
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("description").notEmpty().withMessage("Description is required"),
    body("expiryTime")
      .isISO8601()
      .withMessage("Valid expiry time is required"),
    body("closingTime")
      .isISO8601()
      .withMessage("Valid closing time is required"),
    body("servings")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Servings must be a positive integer"),
    body("quantityUnit")
      .optional()
      .isIn(["servings", "kg", "liters"])
      .withMessage("Quantity unit must be servings, kg, or liters"),
    body("lat")
      .isFloat({ min: -90, max: 90 })
      .withMessage("Latitude must be between -90 and 90"),
    body("lng")
      .isFloat({ min: -180, max: 180 })
      .withMessage("Longitude must be between -180 and 180"),
  ],
  handleValidationErrors,
  createDonation
);

/**
 * @route   GET /api/donations/nearby
 * @desc    Get donations near a user (for volunteers/NGOs/donors/admins)
 * @access  Private
 */
router.get(
  "/nearby",
  auth,
  requireRole("volunteer", "ngo", "donor", "admin"),
  getNearby
);

/**
 * @route   POST /api/donations/:id/reserve
 * @desc    Reserve a donation (for volunteers/NGOs)
 * @access  Private
 */
router.post(
  "/:id/reserve",
  auth,
  requireRole("volunteer", "ngo"),
  reserveDonation
);

module.exports = router;
