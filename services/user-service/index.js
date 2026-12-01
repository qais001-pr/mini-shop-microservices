const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const adminRoutes = require("./routes/user_routes");
const client = require("prom-client");
const register = client.register;

const logger = require("./config/logger");
client.collectDefaultMetrics({ register });



const app = express();

app.use(cors());
app.use(express.json());


connectDB();
app.use(
    "/api/admin",
    adminRoutes
);
// Expose metrics endpoint for Prometheus to scrape
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.send(await register.metrics());
});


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


app.get('/error', (req, res) => {

    logger.error('Internal server error');

    res.status(500).json({
        message: 'Something went wrong'
    });
});
const PORT = process.env.PORT || 3001;

app.listen(PORT,'0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});