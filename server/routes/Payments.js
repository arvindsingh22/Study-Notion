const express = require("express")
const router = express.Router()

const {
    capturePayment,
    verifySignature,
    sendPaymentSuccessEmail,
    enrollFree,
} = require("../controllers/Payments")

const { auth, isStudent } = require("../middlewares/auth")

// Free enrollment route (no payment needed)
router.post("/enrollFree", auth, isStudent, enrollFree)

// Razorpay routes (disabled but kept to avoid import errors)
router.post("/capturePayment", auth, isStudent, capturePayment)
router.post("/verifyPayment", auth, verifySignature)
router.post("/sendPaymentSuccessEmail", auth, sendPaymentSuccessEmail)

module.exports = router
