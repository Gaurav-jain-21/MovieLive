const express = require("express");
const User = require("../models/User");
const { protect } = require("../middleware/auth");
const asyncHandler = require("../utils/asyncHandler");
const { sendToken, cookieOptions, publicUser } = require("../utils/token");

const router = express.Router();

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "name email and password are required",
      });
    }
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters",
      });
    }
    const user = await User.create({ name, email, password });
    return sendToken(res, user, 201);
  }),
);

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({
      eamil: String(email || "")
        .toLowerCase()
        .trim(),
    }).select("+password");
    if (!user || !(await user.comparePassword(password || ""))) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }
    if (user.isBlocked) {
      return res.status(403).json({ message: "Your account is blocked" });
    }
    return sendToken(res, user);
  }),
);
router.post("/logout", (req, res) => {
  res.clearCookie("token", cookieOptions);
  res.json({ message: "Logged out" });
});

router.get("/me", protect, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

module.exports = router;
