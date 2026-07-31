/* ================================================================
   QuickMove AI — Database Seed Script
   
   Usage: node seed.js
   
   This script will:
   - Create 1 demo admin user
   - Create 12 realistic relocation customers
   - Assign varied statuses, risk levels, move dates
   - Print login credentials at the end
   ================================================================ */

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Models
const User = require("./models/User");
const Customer = require("./models/Customer");
const Notification = require("./models/Notification");

// Risk Engine
const { calculateRisk } = require("./services/riskEngine");

// ─── Helper: Days from today ──────────────────────────────────
const daysFromToday = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
};

// ─── Demo Admin Credentials ───────────────────────────────────
const DEMO_ADMIN = {
  name: "Operations Admin",
  email: "admin@quickmove.ai",
  password: "Admin@123",
  role: "admin",
};

// ─── Seed Customers ───────────────────────────────────────────
const SEED_CUSTOMERS = [
  {
    name: "Rahul Sharma",
    from: "Mumbai",
    to: "Bengaluru",
    assigned: "Arjun Kumar",
    moveDate: daysFromToday(2),          // Very close — High risk
    apartmentAssigned: false,
    status: "Pending",
    documents: "Missing",
  },
  {
    name: "Priya Mehta",
    from: "Delhi",
    to: "Hyderabad",
    assigned: "Divya Singh",
    moveDate: daysFromToday(5),          // Close — Medium risk
    apartmentAssigned: false,
    status: "In Progress",
    documents: "Missing",
  },
  {
    name: "Amit Patel",
    from: "Ahmedabad",
    to: "Pune",
    assigned: "Rohan Verma",
    moveDate: daysFromToday(1),          // Extremely close — Critical
    apartmentAssigned: false,
    status: "Pending",
    documents: "Missing",
  },
  {
    name: "Sunita Rao",
    from: "Chennai",
    to: "Mumbai",
    assigned: "Arjun Kumar",
    moveDate: daysFromToday(14),         // 2 weeks — Medium risk
    apartmentAssigned: true,
    status: "In Progress",
    documents: "Missing",
  },
  {
    name: "Vikram Nair",
    from: "Kolkata",
    to: "Delhi",
    assigned: "Meera Joshi",
    moveDate: daysFromToday(30),         // 1 month — Low risk
    apartmentAssigned: true,
    status: "In Progress",
    documents: "Complete",
  },
  {
    name: "Deepa Krishnan",
    from: "Bengaluru",
    to: "Chennai",
    assigned: "Divya Singh",
    moveDate: daysFromToday(60),         // 2 months — Low risk
    apartmentAssigned: true,
    status: "Pending",
    documents: "Complete",
  },
  {
    name: "Sanjay Gupta",
    from: "Jaipur",
    to: "Mumbai",
    assigned: "Rohan Verma",
    moveDate: daysFromToday(7),          // 1 week — High risk (no apt)
    apartmentAssigned: false,
    status: "Pending",
    documents: "Missing",
  },
  {
    name: "Ananya Iyer",
    from: "Hyderabad",
    to: "Bengaluru",
    assigned: "Meera Joshi",
    moveDate: daysFromToday(45),
    apartmentAssigned: true,
    status: "Completed",
    documents: "Complete",
  },
  {
    name: "Rajesh Kumar",
    from: "Lucknow",
    to: "Noida",
    assigned: "Arjun Kumar",
    moveDate: daysFromToday(3),          // Very close
    apartmentAssigned: true,
    status: "In Progress",
    documents: "Missing",
  },
  {
    name: "Kavitha Nair",
    from: "Kochi",
    to: "Bengaluru",
    assigned: "Divya Singh",
    moveDate: daysFromToday(90),
    apartmentAssigned: true,
    status: "Completed",
    documents: "Complete",
  },
  {
    name: "Mohit Agarwal",
    from: "Bhopal",
    to: "Indore",
    assigned: "Rohan Verma",
    moveDate: daysFromToday(20),
    apartmentAssigned: false,
    status: "Pending",
    documents: "Missing",
  },
  {
    name: "Sneha Reddy",
    from: "Visakhapatnam",
    to: "Hyderabad",
    assigned: "Meera Joshi",
    moveDate: daysFromToday(10),
    apartmentAssigned: true,
    status: "In Progress",
    documents: "Missing",
  },
];

// ─── Main Seed Function ───────────────────────────────────────
async function seed() {
  try {
    console.log("====================================");
    console.log("🌱 QuickMove AI — Seed Script");
    console.log("====================================\n");

    // Connect to MongoDB
    console.log("📡 Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB\n");

    // ── Clear existing data ──
    console.log("🧹 Clearing existing data...");
    await Customer.deleteMany({});
    await Notification.deleteMany({});
    console.log("   ✓ Customers cleared");
    console.log("   ✓ Notifications cleared\n");

    // ── Create / Update Admin User ──
    console.log("👤 Creating demo admin user...");
    const existingAdmin = await User.findOne({
      email: DEMO_ADMIN.email,
    });

    if (existingAdmin) {
      console.log("   ℹ️  Admin user already exists — skipping creation.\n");
    } else {
      const hashedPassword = await bcrypt.hash(DEMO_ADMIN.password, 10);
      await User.create({
        name: DEMO_ADMIN.name,
        email: DEMO_ADMIN.email,
        password: hashedPassword,
        role: DEMO_ADMIN.role,
      });
      console.log("   ✓ Demo admin created\n");
    }

    // ── Seed Customers ──
    console.log(`📦 Seeding ${SEED_CUSTOMERS.length} customers...\n`);

    const results = [];
    for (const c of SEED_CUSTOMERS) {
      // Calculate risk based on customer data (no documents uploaded yet in seed)
      const docCount = c.documents === "Complete" ? 4 : 0;
      const riskResult = calculateRisk(c, docCount);

      const customer = await Customer.create({
        ...c,
        riskScore: riskResult.riskScore,
        aiRisk: riskResult.aiRisk,
        priority: riskResult.priority,
        recommendation: riskResult.recommendation,
        reason: riskResult.reason,
        docCompleteness: riskResult.docCompleteness,
        documents: riskResult.documents,
        uploadedDocCount: docCount,
        requiredDocCount: riskResult.requiredDocCount,
      });

      results.push(customer);

      const riskEmoji =
        riskResult.aiRisk === "High"   ? "🔴" :
        riskResult.aiRisk === "Medium" ? "🟡" : "🟢";

      console.log(
        `   ${riskEmoji} [${riskResult.priority}] ${customer.name} — Score: ${riskResult.riskScore} (${riskResult.aiRisk})`
      );

      // Seed a notification for each
      await Notification.create({
        title: "Customer Added (Seed)",
        message: `${customer.name} (${customer.from} → ${customer.to}) — ${riskResult.aiRisk} Risk`,
        type: riskResult.aiRisk === "High" ? "warning" : "info",
      });
    }

    // ── Summary ──
    const highCount = results.filter((c) => c.aiRisk === "High").length;
    const medCount = results.filter((c) => c.aiRisk === "Medium").length;
    const lowCount = results.filter((c) => c.aiRisk === "Low").length;

    console.log("\n====================================");
    console.log("✅ Seed Completed Successfully!");
    console.log("====================================");
    console.log(`\n📊 Summary:`);
    console.log(`   Total Customers : ${results.length}`);
    console.log(`   🔴 High Risk    : ${highCount}`);
    console.log(`   🟡 Medium Risk  : ${medCount}`);
    console.log(`   🟢 Low Risk     : ${lowCount}`);
    console.log("\n====================================");
    console.log("🔑 Demo Login Credentials");
    console.log("====================================");
    console.log(`   Email    : ${DEMO_ADMIN.email}`);
    console.log(`   Password : ${DEMO_ADMIN.password}`);
    console.log(`   Role     : ${DEMO_ADMIN.role}`);
    console.log("====================================\n");

    process.exit(0);
  } catch (error) {
    console.error("\n❌ Seed Error:", error.message);
    process.exit(1);
  }
}

seed();
