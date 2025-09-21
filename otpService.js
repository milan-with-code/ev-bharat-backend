const axios = require("axios");
const admin = require("./config/firebaseAdmin");

const FIREBASE_API_KEY = process.env.FIREBASE_API_KEY;

async function sendOtp(phoneNumber) {
  try {
    if (!phoneNumber.startsWith("+")) {
      throw new Error(
        "Phone number must be in E.164 format, e.g. +919876543210"
      );
    }

    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:sendVerificationCode?key=${FIREBASE_API_KEY}`,
      { phoneNumber }
    );

    return response.data.sessionInfo;
  } catch (err) {
    console.error("Send OTP error:", err.response?.data || err.message);
    throw new Error(err.response?.data?.error?.message || "Failed to send OTP");
  }
}

async function verifyOtp(code, sessionInfo) {
  try {
    const response = await axios.post(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPhoneNumber?key=${FIREBASE_API_KEY}`,
      { code, sessionInfo }
    );

    const { localId } = response.data;
    const customToken = await admin.auth().createCustomToken(localId);
    return customToken;
  } catch (err) {
    console.error("Verify OTP error:", err.response?.data || err.message);
    throw new Error(
      err.response?.data?.error?.message || "Failed to verify OTP"
    );
  }
}

module.exports = { sendOtp, verifyOtp };
