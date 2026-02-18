// const express = require("express");
// const mongoose=require("mongoose");
// // const app=express();
// // app.use(express.json());

// const app = express();
// app.use(express.json());
// app.get("/", (req, res) => {
//     res.send("Hello World from Express");
// });

// app.post('/api/product',(req,res)=>{
//     console.log(req.body);
//     res.send(req.body);
// });

// mongoose.connect("mongodb+srv://abhishek2428cseaiml_db_user:5O3Gw38raZ9NcBVb@cluster0.r1vlamw.mongodb.net/?appName=Cluster0&retryWrites=true&w=majority")
// .then(()=>{
//     console.log("Connected to mongoose");
// })
// .catch((err)=>{
//     console.error("Error connecting to MongoDb:",err)
// })

// app.listen(3000, () => {
//     console.log("Server running at http://localhost:3000");
// });



// console.log("Hello World! This is the server.js file.");
const express = require('express');
const mongoose = require('mongoose');
const Signup = require('./models/product.model.js');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

/* ===========================
   MONGOOSE SCHEMA & MODEL
=========================== */




/* ===========================
   GET ALL USERS
=========================== */
app.get('/api/signup', async (req, res) => {
    try {
        const users = await Signup.find();

        if (users.length === 0) {
            return res.status(404).json({ message: "No users found" });
        }

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching users",
            error: error.message
        });
    }
});


/* ===========================
   GET USER BY ID
=========================== */
app.get('/api/signup/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        const user = await Signup.findById(id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching user",
            error: error.message
        });
    }
});


/* ===========================
   CREATE NEW USER
=========================== */
app.post('/api/signup', async (req, res) => {
    try {
        const { name, email, password, username, gender } = req.body;

        if (!name || !email || !password || !username || !gender) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        const existingUser = await Signup.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email or username already exists"
            });
        }

        const newUser = new Signup({
            name,
            email,
            password,
            username,
            gender
        });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully",
            user: newUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating user",
            error: error.message
        });
    }
});


/* ===========================
   FULL UPDATE (PUT)
=========================== */
app.put('/api/signup/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password, username, gender } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        if (!name || !email || !password || !username || !gender) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const updatedUser = await Signup.findByIdAndUpdate(
            id,
            { name, email, password, username, gender },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating user",
            error: error.message
        });
    }
});


/* ===========================
   PARTIAL UPDATE (PATCH)
=========================== */
//PATCH (PARTIALLY UPDATE) A USER IN DATABASE.
app.patch('/api/signup/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            return res.status(400).json({ message: "Invalid user ID" });
        }
        const updateUser = await Signup.findByIdAndUpdate(
            id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        )
        if(!updateUser){
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User updated successfully", user: updateUser });
    } catch (error) {
        return res.status(500).json({ message: "Error updating user", error: error.message });
    }
});
// app.patch('/api/signup/:id', async (req, res) => {
//     try {
//         const { id } = req.params;

//         if (!mongoose.Types.ObjectId.isValid(id)) {
//             return res.status(400).json({ message: "Invalid user ID" });
//         }

//         const updatedUser = await Signup.findByIdAndUpdate(
//             id,
//             req.body,
//             { new: true, runValidators: true }
//         );

//         if (!updatedUser) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         res.status(200).json({
//             message: "User updated successfully",
//             user: updatedUser
//         });

//     } catch (error) {
//         res.status(500).json({
//             message: "Error updating user",
//             error: error.message
//         });
//     }
// });


/* ===========================
   DELETE USER
=========================== */
app.delete('/api/signup/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        const deletedUser = await Signup.findByIdAndDelete(id);

        if (!deletedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "User deleted successfully",
            user: deletedUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting user",
            error: error.message
        });
    }
});


/* ===========================
   404 ROUTE HANDLER
=========================== */
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});


/* ===========================
   CONNECT DATABASE & START SERVER
=========================== */
mongoose.connect(process.env.MONGO_DB_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB");
    })
    .catch((error) => {
        console.error("❌ MongoDB connection error:", error.message);
    });

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
