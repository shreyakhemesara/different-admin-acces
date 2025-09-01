const express = require('express')
const UserModel = require('../models/userModel')
const adminRouts = express.Router()

adminRouts.post('/userrole', async (req, res) => {
    try {
        console.log(req.body);
        const changedArr = req.body;

        changedArr.forEach(async (item) => {
            console.log((item.email));

            await UserModel.updateOne(
                { email: item.email },
                { $set: { role: "admin" } }
            )

        });

        res.status(200).json({
            message: "successfully role changed"
        })

    } catch (error) {
        console.log(error);

        res.status(400).json({ message: "please make some changes" });
    }
})

adminRouts.post('/user-adminrole', async (req, res) => {
    try {
        console.log(req.body);
        const changedArr = req.body;

        changedArr.forEach(async (item) => {
            console.log(item.email);
            await UserModel.updateOne(
                { email: item.email },
                { $set: { role: item.role } }
            )

        });
        res.status(200).json({
            message: "successfully data changed"
        })

    } catch (error) {
        res.status(400).json({ message: "please make some changes " })
    }
})

module.exports = adminRouts;