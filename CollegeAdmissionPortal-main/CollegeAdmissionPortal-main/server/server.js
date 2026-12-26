const express = require("express");
const cors = require("cors");
const path = require("path");

const db = require("./database/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

app.use(cors());

// Increase JSON Size
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({
    extended: true,
    limit: "10mb"
}));

// Upload Folder
app.use("/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// API
app.use("/api", studentRoutes);

// Test
app.get("/", (req, res) => {

    res.json({

        success: true,

        message: "SJCET Admission Portal Backend Running"

    });

});

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`🚀 Server Running : http://localhost:${PORT}`);

});