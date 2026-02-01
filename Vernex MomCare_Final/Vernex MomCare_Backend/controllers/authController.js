const User = require("../models/User");
const Patient = require("../models/Patient");

// ADMIN credentials (temporary hardcoded)
const ADMIN_EMAIL = "admin@vnx.com";
const ADMIN_PASSWORD = "admin123";

/* ========================= LOGIN ========================= */
const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // ADMIN LOGIN
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      return res.status(200).json({
        success: true,
        role: "admin",
        user: {
          id: "admin",
          email: ADMIN_EMAIL,
          name: "Admin"
        },
        message: "Admin login successful",
      });
    }

    // DOCTOR LOGIN
    if (role === "doctor") {
      const doctor = await User.findOne({ email, role: "doctor" });

      if (!doctor || doctor.password !== password) {
        return res.status(401).json({ success: false, message: "Invalid doctor credentials" });
      }

      return res.status(200).json({
        success: true,
        role: "doctor",
        user: {
          id: doctor._id,          // ✅ VERY IMPORTANT
          name: doctor.name,
          email: doctor.email,
          role: doctor.role,
          specialty: doctor.specialty,
        },
      });
    }

    // PATIENT LOGIN
    if (role === "patient") {
      const patient = await Patient.findOne({ email });

      if (!patient || patient.password !== password) {
        return res.status(401).json({ success: false, message: "Invalid patient credentials" });
      }

      return res.status(200).json({
        success: true,
        role: "patient",
        user: {
          id: patient._id,        // ✅ VERY IMPORTANT
          name: patient.name,
          email: patient.email,
          role: "patient",
        },
      });
    }

    return res.status(400).json({ success: false, message: "Invalid role selected" });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* ========================= ADMIN CREATE DOCTOR ========================= */
const createDoctorByAdmin = async (req, res) => {
  try {
    const { adminEmail, adminPassword, name, email, password, specialty, phone } = req.body;

    // Verify admin
    if (adminEmail !== ADMIN_EMAIL || adminPassword !== ADMIN_PASSWORD) {
      return res.status(403).json({ success: false, message: "Only admin can create doctors" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Doctor already exists" });
    }

    const doctor = await User.create({
      name,
      email,
      password,
      role: "doctor",
      specialty,
      phone,
    });

    res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      doctor,
    });

  } catch (error) {
    console.error("Admin create doctor error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/* ========================= DOCTOR CREATE PATIENT ========================= */
const createPatientByDoctor = async (req, res) => {
  try {
    const {
      doctorId,
      name,
      email,
      password,
      age,
      pregnancyStartDate,
      phone,
      notes
    } = req.body;

    console.log("Incoming doctorId:", doctorId); // 👈 debug line

    // 1️⃣ Validate doctorId
    const doctor = await User.findById(doctorId);

    if (!doctor || doctor.role !== "doctor") {
      return res.status(403).json({ success: false, message: "Only doctors can create patients" });
    }

    // 2️⃣ Check existing patient
    const existing = await Patient.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: "Patient already exists" });
    }

    // 3️⃣ Create patient
    const patient = await Patient.create({
      name,
      email,
      password,
      age,
      pregnancyStartDate,
      contactPhone: phone,
      medicalNotes: notes,
      doctorId: doctor._id,
      riskStatus: "normal",
      gestationalWeek: 1,
    });

    res.status(201).json({
      success: true,
      message: "Patient created successfully",
      patient,
    });

  } catch (error) {
    console.error("Doctor create patient error:", error);
    res.status(500).json({ success: false, message: "Server error while creating patient" });
  }
};


module.exports = {
  login,
  createDoctorByAdmin,
  createPatientByDoctor,
};
