const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();



const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ Routes import
const authRoutes = require("./routes/auth");     // agar already hai
const personalRoutes = require("./routes/personal");
const doctorProfileRoutes = require("./routes/doctorProfile");
const doctorRoutes = require("./routes/doctors");
const appointmentsRoutes = require("./routes/appointments");
const doctorShowRoutes = require("./routes/doctorshow");
const usersshow = require("./routes/usershow");
const chatRoutes = require("./routes/chat");
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const medicinesRoutes = require("./routes/medicines");
const appointmentShowRoutes = require("./routes/appointmentsshow");
const doctorAppointmentsRoutes = require("./routes/doctorappointments");
const medicinesDisplay = require("./routes/medicinesdisplay");
const ordersRoute = require("./routes/orders");
const userOrdersShow = require("./routes/userOrdersShow");
const adminOrders = require("./routes/adminOrders");
const doctorConsultationRoutes = require("./routes/doctorConsultationRoutes");
const consultationChatRoutes = require("./routes/consultationChatRoutes");


app.use("/api/consultation-chats", consultationChatRoutes);
app.use("/api/doctor-consultation", doctorConsultationRoutes);
app.use("/api/adminorders", adminOrders);
app.use("/api/userorders", userOrdersShow);
app.use("/api/orders", ordersRoute);
app.use("/api/medicines", medicinesDisplay);
app.use("/api/medicines", medicinesRoutes);
app.use("/api", doctorAppointmentsRoutes);
app.use("/api", appointmentShowRoutes);
app.use("/api", authRoutes);
app.use("/api", personalRoutes);
app.use("/api", doctorProfileRoutes);
app.use("/api", doctorRoutes);
app.use("/api/appointments", appointmentsRoutes);
app.use("/api", doctorShowRoutes);
app.use("/api", usersshow);
app.use("/api", chatRoutes);


// ✅ Simple test to confirm server working
app.get("/", (req, res) => {
  res.send("Server running ✅");
});

// ✅ Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
