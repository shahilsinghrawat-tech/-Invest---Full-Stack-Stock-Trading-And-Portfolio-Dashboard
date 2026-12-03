const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

module.exports.userVerification = async (req, res, next) => {
    try {
        const token =
            req.cookies?.token;

        if (!token) {
            return res.status(401).json({ status: false, message: "Not authenticated" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await UserModel.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({ status: false, message: "USER NOT FOUND" });
        }


        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({ status: false, mesage: "Invalid or expired token" });
    }
};

module.exports.authorizeRoles = (...allowed) => {
    return (req, res, next) => {
        if (!req.user || !allowed.includes(req.user.role)) {
            return res.status(403).json({ status: false, message: "Access denied" });
        }
        next();
    };
};