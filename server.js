const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config;
require("./config/firebaseAdmin.js");

const { sendOtp, verifyOtp } = require("./otpService");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is running 🚀" });
});

app.post("/send-otp", async (req, res) => {
  const { phoneNumber } = req.body;
  try {
    const sessionInfo = await sendOtp(phoneNumber);
    res.json({ success: true, sessionInfo });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

app.post("/verify-otp", async (req, res) => {
  const { code, sessionInfo } = req.body;
  try {
    const customToken = await verifyOtp(code, sessionInfo);
    res.json({ success: true, token: customToken });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
