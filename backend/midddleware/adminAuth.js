const jwt = require("jsonwebtoken");
const bcrypt = require('bcryptjs')
const adminAuth = async (req, res, next) => {
    const token = req.headers.authorization;
    if (!req.headers.user) {
        return res.status(400).json({ message: "user header missing" });
    }
    const datas = JSON.parse(req.headers.user);
    console.log(("users", datas));
    if (!token) {
        return res.status(400).json({ message: "unauthoized" });
    }

    const result = jwt.verify(token.split(" ")[1], "shreya");
    console.log("result", result);
    const { email, password, role } = result.result;

    console.log("email", email, datas.email);
    if (email !== datas.email) {
        return res.status(402).json({
            message: "incorrect email"
        })


    }
    const reqpassword = datas.password;
    const response = await bcrypt.compare(reqpassword, password);
    if (!response) {
        res.status(401).json({
            message: 'incorrect password'
        })
    }
    console.log("role", role);

    if (role == "admin") {
        next();
    } else {
        req.status(401).json({ message: "unauthorized" })
    }

}

module.exports = adminAuth