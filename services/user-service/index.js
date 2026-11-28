const express = require("express");
const cors = require("cors");

const connectDB = require("./config/database");
const adminRoutes = require("./routes/user_routes");

const app = express();

app.use(cors());
app.use(express.json());


connectDB();
app.use(
    "/api/admin",
    adminRoutes
);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "User service is running!!!..."
    });
});


app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "User Service is healthy!!!..."
    });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT,'0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});