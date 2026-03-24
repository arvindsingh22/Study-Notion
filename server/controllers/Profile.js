const Profile = require("../models/Profile");
const User = require("../models/User");
const Course = require("../models/Course");

// Method for updating a profile
exports.updateProfile = async (req, res) => {
	try {
		const { dateOfBirth = "", about = "", contactNumber="",firstName,lastName,gender="" } = req.body;
		const id = req.user.id;

		const userDetails = await User.findById(id);
		const profile = await Profile.findById(userDetails.additionalDetails);

		userDetails.firstName = firstName || userDetails.firstName;
		userDetails.lastName = lastName || userDetails.lastName;
		profile.dateOfBirth = dateOfBirth || profile.dateOfBirth;
		profile.about = about || profile.about;
		profile.gender = gender || profile.gender;
		profile.contactNumber = contactNumber || profile.contactNumber;

		await profile.save();
		await userDetails.save();

		return res.json({
			success: true,
			message: "Profile updated successfully",
			profile,
			userDetails
		});
	} catch (error) {
		console.log(error);
		return res.status(500).json({ success: false, error: error.message });
	}
};

exports.deleteAccount = async (req, res) => {
	try {
		const id = req.user.id;
		const user = await User.findById({ _id: id });
		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}
		await Profile.findByIdAndDelete({ _id: user.additionalDetails });
		await User.findByIdAndDelete({ _id: id });
		res.status(200).json({ success: true, message: "User deleted successfully" });
	} catch (error) {
		console.log(error);
		res.status(500).json({ success: false, message: "User Cannot be deleted successfully", error: error.message });
	}
};

exports.getAllUserDetails = async (req, res) => {
	try {
		const id = req.user.id;
		const userDetails = await User.findById(id).populate("additionalDetails").exec();
		res.status(200).json({ success: true, message: "User Data fetched successfully", data: userDetails });
	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
};

exports.getEnrolledCourses = async (req, res) => {
	try {
		const id = req.user.id;
		const user = await User.findById(id);
		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}
		const enrolledCourses = await User.findById(id).populate({
			path: "courses",
			populate: { path: "courseContent" }
		}).populate("courseProgress").exec();
		res.status(200).json({ success: true, message: "User Data fetched successfully", data: enrolledCourses });
	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
}

// ── Update Display Picture (Base64 — No Cloudinary) ──────────────
exports.updateDisplayPicture = async (req, res) => {
	try {
		const id = req.user.id;
		const user = await User.findById(id);
		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		const image = req.files?.pfp;
		if (!image) {
			return res.status(404).json({ success: false, message: "Image not found" });
		}

		// Convert to base64 and save directly to DB
		const base64Image = `data:${image.mimetype};base64,${image.data.toString('base64')}`;

		const updatedUser = await User.findByIdAndUpdate(
			{ _id: id },
			{ image: base64Image },
			{ new: true }
		);

		return res.status(200).json({
			success: true,
			message: "Image updated successfully",
			data: updatedUser,
		});

	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
}

// ── Instructor Dashboard ──────────────────────────────────────────
exports.instructorDashboard = async (req, res) => {
	try {
		const id = req.user.id;
		const courseData = await Course.find({ instructor: id });
		const courseDetails = courseData.map((course) => {
			const totalStudents = course?.studentsEnrolled?.length;
			const totalRevenue = course?.price * totalStudents;
			return {
				_id: course._id,
				courseName: course.courseName,
				courseDescription: course.courseDescription,
				totalStudents,
				totalRevenue,
			};
		});
		res.status(200).json({ success: true, message: "User Data fetched successfully", data: courseDetails });
	} catch (error) {
		return res.status(500).json({ success: false, message: error.message });
	}
}
