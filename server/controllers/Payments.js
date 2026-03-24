const Course = require("../models/Course");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");
const { courseEnrollmentEmail } = require("../mail/templates/courseEnrollmentEmail");
const mongoose = require("mongoose");
const CourseProgress = require("../models/CourseProgress");

// ── Helper: enroll student in courses ────────────────────────────
const enrollStudent = async (courses, userId) => {
    for (const course_id of courses) {
        // Add student to course
        const course = await Course.findByIdAndUpdate(
            course_id,
            { $push: { studentsEnrolled: userId } },
            { new: true }
        );
        if (!course) throw new Error("Course not found: " + course_id);

        // Add course to user
        await User.updateOne(
            { _id: userId },
            { $push: { courses: course_id } }
        );

        // Create course progress
        const newCourseProgress = new CourseProgress({
            userID: userId,
            courseID: course_id,
        });
        await newCourseProgress.save();

        // Add course progress to user
        await User.findByIdAndUpdate(userId, {
            $push: { courseProgress: newCourseProgress._id },
        });

        // Send enrollment email (non-blocking)
        try {
            const recipient = await User.findById(userId);
            const emailTemplate = courseEnrollmentEmail(
                course.courseName,
                recipient.firstName + " " + recipient.lastName,
                course.courseDescription,
                course.thumbnail
            );
            await mailSender(
                recipient.email,
                `You have successfully enrolled for ${course.courseName}`,
                emailTemplate
            );
        } catch (emailErr) {
            console.log("Email failed (non-critical):", emailErr.message);
        }
    }
};

// ── FREE ENROLLMENT ───────────────────────────────────────────────
exports.enrollFree = async (req, res) => {
    const { courses } = req.body;
    const userId = req.user.id;

    if (!courses || courses.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid course IDs",
        });
    }

    try {
        // Check already enrolled
        for (const course_id of courses) {
            const course = await Course.findById(course_id);
            if (!course) {
                return res.status(404).json({ success: false, message: "Course not found" });
            }
            const uid = new mongoose.Types.ObjectId(userId);
            if (course.studentsEnrolled.includes(uid)) {
                return res.status(200).json({
                    success: false,
                    message: "You are already enrolled in this course",
                });
            }
        }

        await enrollStudent(courses, userId);

        return res.status(200).json({
            success: true,
            message: "Enrolled successfully!",
        });

    } catch (error) {
        console.error("enrollFree error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ── CAPTURE PAYMENT (disabled) ────────────────────────────────────
exports.capturePayment = async (req, res) => {
    return res.status(200).json({ success: false, message: "Payment gateway disabled. Use free enrollment." });
};

// ── VERIFY SIGNATURE (disabled) ──────────────────────────────────
exports.verifySignature = async (req, res) => {
    return res.status(200).json({ success: false, message: "Payment gateway disabled." });
};

// ── SEND PAYMENT SUCCESS EMAIL (disabled) ────────────────────────
exports.sendPaymentSuccessEmail = async (req, res) => {
    return res.status(200).json({ success: false, message: "Payment gateway disabled." });
};
