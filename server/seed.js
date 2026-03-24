// seed.js — server folder mein rakh aur chalao:
// node seed.js

const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

// ── Models (adjust path if different) ────────────────────────────
const User = require("./models/User");
const Profile = require("./models/Profile");
const Category = require("./models/Category");
const Course = require("./models/Course");
const Section = require("./models/Section");
const SubSection = require("./models/SubSection");

const MONGO_URL = process.env.MONGODB_URL;

async function seed() {
  await mongoose.connect(MONGO_URL);
  console.log("✅ DB Connected");

  // ── 1. Clean old seed data ──────────────────────────────────────
  await Category.deleteMany({});
  console.log("🗑️  Old categories deleted");

  // ── 2. Create Categories ────────────────────────────────────────
  const categories = await Category.insertMany([
    { name: "Web Development",    description: "Learn HTML, CSS, JavaScript, React, Node and more." },
    { name: "Data Science",       description: "Python, Machine Learning, Deep Learning and AI." },
    { name: "Mobile Development", description: "Android, iOS, React Native and Flutter." },
    { name: "Cloud Computing",    description: "AWS, Azure, GCP and DevOps fundamentals." },
    { name: "Cyber Security",     description: "Ethical hacking, network security and cryptography." },
  ]);
  console.log("✅ Categories created:", categories.map(c => c.name));

  // ── 3. Create / find Instructor user ───────────────────────────
  let instructor = await User.findOne({ accountType: "Instructor" });

  if (!instructor) {
    const bcrypt = require("bcrypt");
    const profileDetails = await Profile.create({
      gender: "Male",
      dateOfBirth: "1990-01-01",
      about: "Demo instructor account for Study Notion.",
      contactNumber: "9999999999",
    });

    instructor = await User.create({
      firstName: "Demo",
      lastName: "Instructor",
      email: "instructor@demo.com",
      password: await bcrypt.hash("Demo@1234", 10),
      accountType: "Instructor",
      approved: true,
      additionalDetails: profileDetails._id,
      image: `https://api.dicebear.com/6.x/initials/svg?seed=Demo Instructor&backgroundColor=00897b&backgroundType=solid&fontFamily=Arial&fontWeight=600`,
    });
    console.log("✅ Instructor created — email: instructor@demo.com | password: Demo@1234");
  } else {
    console.log("✅ Existing instructor found:", instructor.email);
  }

  // ── 4. Course data ──────────────────────────────────────────────
  const coursesData = [
    {
      courseName: "Complete Web Development Bootcamp",
      courseDescription: "Learn full-stack web development from scratch. Covers HTML, CSS, JavaScript, React.js, Node.js, Express.js and MongoDB. Build real-world projects and become a job-ready developer.",
      whatYouWillLearn: "HTML5 & CSS3, JavaScript ES6+, React.js, Node.js, Express.js, MongoDB, REST APIs, Authentication",
      price: 0,
      category: "Web Development",
      tag: ["html", "css", "javascript", "react", "nodejs", "mongodb"],
      sections: [
        {
          sectionName: "Getting Started with HTML & CSS",
          subSections: [
            { title: "Introduction to HTML", description: "Learn the basics of HTML structure and tags.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "10" },
            { title: "CSS Fundamentals",     description: "Styling your web pages using CSS.",            videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "12" },
            { title: "Responsive Design",    description: "Making websites mobile-friendly.",             videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "15" },
          ]
        },
        {
          sectionName: "JavaScript Essentials",
          subSections: [
            { title: "JS Variables & Functions", description: "Core JavaScript concepts.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "14" },
            { title: "DOM Manipulation",         description: "Interacting with the browser DOM.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "16" },
            { title: "ES6+ Features",            description: "Arrow functions, promises, async/await.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "18" },
          ]
        },
        {
          sectionName: "React.js Frontend",
          subSections: [
            { title: "React Components & Props", description: "Building reusable UI components.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "20" },
            { title: "State & Hooks",            description: "useState, useEffect and custom hooks.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "22" },
          ]
        },
      ]
    },
    {
      courseName: "Python for Data Science & Machine Learning",
      courseDescription: "Master Python programming and apply it to Data Science and Machine Learning. Learn NumPy, Pandas, Matplotlib, Scikit-Learn and build end-to-end ML projects.",
      whatYouWillLearn: "Python basics, NumPy, Pandas, Data Visualization, Scikit-Learn, Regression, Classification, Clustering",
      price: 0,
      category: "Data Science",
      tag: ["python", "data science", "machine learning", "numpy", "pandas"],
      sections: [
        {
          sectionName: "Python Programming Basics",
          subSections: [
            { title: "Python Setup & Syntax",   description: "Install Python and write your first program.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "10" },
            { title: "Data Types & Loops",      description: "Variables, lists, dicts, loops and functions.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "14" },
          ]
        },
        {
          sectionName: "Data Analysis with Pandas",
          subSections: [
            { title: "Introduction to Pandas",  description: "DataFrames, Series and data manipulation.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "16" },
            { title: "Data Cleaning",           description: "Handling missing values and outliers.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "18" },
          ]
        },
        {
          sectionName: "Machine Learning with Scikit-Learn",
          subSections: [
            { title: "Linear Regression",       description: "Predicting continuous values.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "20" },
            { title: "Classification Models",   description: "Logistic regression, decision trees.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "22" },
          ]
        },
      ]
    },
    {
      courseName: "React Native Mobile App Development",
      courseDescription: "Build cross-platform mobile apps for iOS and Android using React Native. Learn navigation, state management, API integration and deploy your apps.",
      whatYouWillLearn: "React Native setup, Components, Navigation, Redux, REST API integration, Push Notifications, App Deployment",
      price: 0,
      category: "Mobile Development",
      tag: ["react native", "mobile", "ios", "android", "javascript"],
      sections: [
        {
          sectionName: "React Native Fundamentals",
          subSections: [
            { title: "Setting Up Environment",  description: "Install Expo and run your first app.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "12" },
            { title: "Core Components",         description: "View, Text, Image, ScrollView and more.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "15" },
          ]
        },
        {
          sectionName: "Navigation & State",
          subSections: [
            { title: "React Navigation",        description: "Stack, Tab and Drawer navigation.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "18" },
            { title: "Redux in React Native",   description: "Managing global state with Redux Toolkit.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "20" },
          ]
        },
      ]
    },
    {
      courseName: "AWS Cloud Practitioner Complete Course",
      courseDescription: "Get started with Amazon Web Services. Learn core AWS services including EC2, S3, RDS, Lambda and prepare for the AWS Cloud Practitioner certification.",
      whatYouWillLearn: "AWS Core Services, EC2, S3, RDS, IAM, Lambda, CloudFormation, Cloud Security, Billing & Pricing",
      price: 0,
      category: "Cloud Computing",
      tag: ["aws", "cloud", "devops", "ec2", "s3", "lambda"],
      sections: [
        {
          sectionName: "Introduction to Cloud & AWS",
          subSections: [
            { title: "What is Cloud Computing?", description: "IaaS, PaaS, SaaS explained.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "10" },
            { title: "AWS Global Infrastructure", description: "Regions, Availability Zones and Edge locations.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "12" },
          ]
        },
        {
          sectionName: "Core AWS Services",
          subSections: [
            { title: "EC2 & Auto Scaling",      description: "Virtual machines on AWS.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "16" },
            { title: "S3 Storage",              description: "Object storage with S3 buckets.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "14" },
            { title: "Lambda Functions",        description: "Serverless computing on AWS.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "18" },
          ]
        },
      ]
    },
    {
      courseName: "Ethical Hacking & Cyber Security",
      courseDescription: "Learn ethical hacking from scratch. Understand network security, penetration testing, vulnerability assessment and how to protect systems from cyber attacks.",
      whatYouWillLearn: "Network Security, Penetration Testing, Kali Linux, Metasploit, SQL Injection, XSS, OWASP Top 10",
      price: 0,
      category: "Cyber Security",
      tag: ["ethical hacking", "cyber security", "penetration testing", "kali linux"],
      sections: [
        {
          sectionName: "Cyber Security Fundamentals",
          subSections: [
            { title: "Introduction to Ethical Hacking", description: "Types of hackers, legal aspects and methodology.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "12" },
            { title: "Networking Basics",               description: "TCP/IP, DNS, HTTP and network protocols.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "15" },
          ]
        },
        {
          sectionName: "Penetration Testing",
          subSections: [
            { title: "Kali Linux Setup",         description: "Installing and using Kali Linux tools.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "16" },
            { title: "SQL Injection Attacks",    description: "Finding and exploiting SQL vulnerabilities.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "20" },
          ]
        },
      ]
    },
    {
      courseName: "Node.js & Express Backend Development",
      courseDescription: "Build powerful backend APIs using Node.js and Express.js. Learn REST API design, authentication, database integration with MongoDB and deploy your backend.",
      whatYouWillLearn: "Node.js, Express.js, REST APIs, JWT Authentication, MongoDB, Mongoose, File Uploads, Deployment",
      price: 0,
      category: "Web Development",
      tag: ["nodejs", "express", "backend", "api", "mongodb"],
      sections: [
        {
          sectionName: "Node.js Fundamentals",
          subSections: [
            { title: "Node.js Introduction",    description: "Event loop, modules and npm.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "12" },
            { title: "File System & Streams",   description: "Reading and writing files in Node.js.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "14" },
          ]
        },
        {
          sectionName: "Building REST APIs",
          subSections: [
            { title: "Express.js Setup",        description: "Creating routes and middleware.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "16" },
            { title: "JWT Authentication",      description: "Securing APIs with JSON Web Tokens.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "18" },
            { title: "MongoDB Integration",     description: "Connecting Express with MongoDB using Mongoose.", videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", timeDuration: "20" },
          ]
        },
      ]
    },
  ];

  // ── 5. Insert Courses ───────────────────────────────────────────
  let totalCourses = 0;
  for (const courseData of coursesData) {
    // Find category
    const category = categories.find(c => c.name === courseData.category);
    if (!category) { console.log("❌ Category not found:", courseData.category); continue; }

    // Create sections & subsections
    const sectionIds = [];
    for (const secData of courseData.sections) {
      const subSectionIds = [];
      for (const subData of secData.subSections) {
        const sub = await SubSection.create({
          title:       subData.title,
          timeDuration: subData.timeDuration,
          description: subData.description,
          videoUrl:    subData.videoUrl,
        });
        subSectionIds.push(sub._id);
      }
      const section = await Section.create({
        sectionName: secData.sectionName,
        subSection:  subSectionIds,
      });
      sectionIds.push(section._id);
    }

    // Create course
    const course = await Course.create({
      courseName:        courseData.courseName,
      courseDescription: courseData.courseDescription,
      instructor:        instructor._id,
      whatYouWillLearn:  courseData.whatYouWillLearn,
      courseContent:     sectionIds,
      price:             courseData.price,
      tag:               courseData.tag,
      category:          category._id,
      thumbnail:         `https://picsum.photos/seed/${encodeURIComponent(courseData.courseName)}/400/250`,
      status:            "Published",
      studentsEnrolled:  [],
    });

    // Add course to instructor
    await User.findByIdAndUpdate(instructor._id, {
      $push: { courses: course._id }
    });

    // Add course to category
    await Category.findByIdAndUpdate(category._id, {
      $push: { courses: course._id }
    });

    totalCourses++;
    console.log(`✅ Course created: ${courseData.courseName}`);
  }

  console.log(`\n🎉 Seed complete! ${totalCourses} courses added.`);
  console.log(`\n📋 Instructor Login:`);
  console.log(`   Email   : instructor@demo.com`);
  console.log(`   Password: Demo@1234`);
  console.log(`\n📋 Signup OTP: 123456`);

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});