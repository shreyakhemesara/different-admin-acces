const express = require('express');
const UserModel = require('../models/userModel');
const userRoutes = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const app = express();
app.use(express.json());
//gettng all users
userRoutes.get('/all', async (req, res) => {
    const users = await UserModel.find();
    res.status(200).json(users);
})


//registering acoount

userRoutes.post(
    '/register',

    [
        body("userName").notEmpty(),
        body("email").isEmail().withMessage("invalid email"),
        body("password").isLength({ min: 5 }),

    ],
    async (req, res) => {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            result.errors = result.errors.map((items) => {
                if (items.path == "userName") {
                    items.msg = "invalid username";
                    return items;
                }
                if (items.path == "email") {
                    items.msg = "invalid email";
                    return items;
                }
                if (items.path == "password") {
                    items.msg = "invalid password";
                    return items;
                }
                return items;
            })
            return res.status(400).json({ result })
        }
        try {
            const emailresult = await UserModel.find({ email: req.body.email });
            console.log(emailresult);
            if (emailresult.length !== 0) {
                return res.status(400).json({ message: "email already exists" });
            }

            req.body.role = "user";
            req.body.password = await bcrypt.hash(req.body.password, 10);
            await UserModel.insertOne(req.body);
            res.status(200).json({ message: "succesfully registered" });
        } catch (error) {

            res.status(500).json({ message: error });


        }
    },


)

userRoutes.post(
    "/login",
    [
        body("email").isEmail(),
        body("password").isLength({ min: 5 }),
    ],
    async (req, res) => {
        const result = validationResult(req);

        if (!result.isEmpty()) {
            result.errors = result.errors.map((items) => {
                if (items.path == "email") {
                    items.msg = "invalid email";
                    return items;
                }
                if (items.path == "password") {
                    items.msg = "invalid password";
                    return items;
                }
                return items;
            })
            return res.status(400).json({ result });

        }
        const { email, password } = req.body;
        try {
            const result = await UserModel.findOne({ email });
            if (!result) {
                return res.status(400).json({ invalid: "wrong email" });
            }

            if (await bcrypt.compare(password, result.password)) {
                const token = jwt.sign({ result }, "shreya", {
                    expiresIn: "2h"
                });
                res.status(200).json({
                    message: "succesfull", token, role: result.role,
                    data: { email },
                });

            } else {
                res.status(400).json({ invalid: "wrong password" });
            }

        } catch (error) {

            res.status(500).json({ message: error });
        }
    }
)


module.exports = userRoutes;