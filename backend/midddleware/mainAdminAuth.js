const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs')
const mainAdminAuth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "unauthorized" });
        }

        const result = jwt.verify(token, "shreya");
        const { role } = result.result;

        if (role === "main") {
            req.user = result.result; // attach user data for later
            next();
        } else {
            return res.status(403).json({ message: "forbidden" });
        }
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};


module.exports = mainAdminAuth;