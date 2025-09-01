const express = require('express');
const connectDB = require('./lib/db');
const cors = require('cors');
const userRoutes = require("./routes/userRoutes");
const adminRouts = require('./routes/adminRoutes');
const adminAuth = require('./midddleware/adminAuth');
const proAuth = require('./midddleware/proAuth')
const UserModel = require('./models/userModel');
const mainAdminAuth = require('./midddleware/mainAdminAuth');
const app = express();
app.use(express.json());
app.use(cors());


app.get('/', (req, res) => {
    res.send('Hello World');
});
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRouts);

app.get("/product", proAuth, (req, res) => {
    res.status(200).json({
        message: "its the product data"
    })
})

//Fetch all users (role: "user") - Accessible only by admins
app.get('/admin', adminAuth, async (req, res) => {
    try {
        const userData = await UserModel.aggregate([
            { $match: { role: "user" } },
            { $project: { _id: 0, userName: 1, email: 1, role: 1 } },

        ])
        res.status(200).json({
            message: "it is the admin data", allUsers: userData
        })
    } catch (error) {
        res.status(400).json({
            message: error
        })
    }
})
//Fetch all users (role: "user") - Accessible only by admins

app.get("/mainadmin", mainAdminAuth, async (req, res) => {
    try {
        const userdata = await UserModel.aggregate([
            { $match: { role: { $ne: "main" } } },
            {
                $project: {
                    _id: 0, userName: 1, email: 1, role: 1
                }
            }
        ])
        res.status(200).json({
            message: "its the admin data",
            allUsers: userdata  // Changed from 'userdata' to 'allUsers'
        })
    }
    catch (error) {
        res.status(400).json({
            message: error
        })
    }
})


connectDB();

app.listen(5000, () => {
    console.log(`Server running on http://localhost:5000`);
});