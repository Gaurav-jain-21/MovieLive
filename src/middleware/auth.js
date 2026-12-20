const jwt = require("jsonwebtoken");
const User = require("../models/User");

const project = async (req, res, next) => {
  try {
    let token = req.cookies.token;

    if (!token && req.header.authorization?.startsWith("Bearer ")) {
      token = req.header.authorization.split(" ")[1];
    }
    if (!token) {
      return res.status(401).json({ message: "please log in first" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.sub);
    if (!user) {
      return res.status(401).json({ message: "User no longer exists" });
    }
    if (user.isBlocked) {
      return res.status(403).json({ message: "Your account is blocked " });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "you do not have permission" });
    }
    next();
  };
};
module.exports = { protect, authorize };
