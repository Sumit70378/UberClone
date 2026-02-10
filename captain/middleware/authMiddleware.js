const jwt = require("jsonwebtoken");
const captainModel = require("../models/captain.model");
const blacklistTokenSchema = require("../models/blacklisttoken.model");
module.exports.captainAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token =
      req.cookies.token ||
      (authHeader && authHeader.startsWith("Bearer ") && authHeader.split(" ")[1]);

    if (!token) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const blacklisted = await blacklistTokenSchema.findOne({ token });
    if (blacklisted) {
      return res.status(401).json({ message: "Token blacklisted" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("Decoded token:", decoded);

    const captain = await captainModel.findById(decoded.id); // ✅ FIXED

    if (!captain) {
      return res.status(401).json({ message: "Captain not found" });
    }

    req.captain = captain; // ✅ FIXED

    next();
  } catch (error) {
    console.log("Auth error:", error.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
