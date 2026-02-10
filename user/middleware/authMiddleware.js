const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const blacklistTokenSchema = require("../models/blacklisttoken.model");
module.exports.userAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.header.authorization.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const blacklisted = await blacklistTokenSchema.find({token});
        if (blacklisted.length > 0) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId);
        if (!user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        req.user = user;
        next();
    }
    catch (error) {
        res.status(401).json({ message: error.message });
    }

}
