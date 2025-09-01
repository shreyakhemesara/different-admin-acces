const jwt = require("jsonwebtoken");

const proAuth = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "shreya"); // decode the token
        req.user = decoded.result; // attach decoded user info (id, email, role, etc.) to request

        // If you only want admins to access:
        // if (req.user.role !== "admin") {
        //   return res.status(403).json({ message: "Unauthorized: Admins only" });
        // }

        // If all logged-in users can access:
        next();
    } catch (err) {
        return res.status(403).json({ message: "Invalid or expired token" });
    }
};

module.exports = proAuth;
