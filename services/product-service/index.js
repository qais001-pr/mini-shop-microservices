const express = require("express");
const cors = require("cors");

const connectDB = require("./config/database");

const productRoutes = require("./routes/product_routes");
const logger = require("./config/logging");
const client = require('prom-client')

const register = client.register;
const app = express();

client.collectDefaultMetrics({ register });
// Middleware

app.use(cors());

app.use(express.json());

connectDB();

app.get("/health", (req, res) => {

    res.json({
        success: true,
        message: "Product Service is healthy!!!..."
    });

});

app.use(
    "/api/products",
    productRoutes
);

// Expose metrics endpoint for Prometheus to scrape
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.send(await register.metrics());
});


app.get('/error', (req, res) => {

    logger.error('Internal server error');

    res.status(500).json({
        message: 'Something went wrong'
    });
});


const PORT = process.env.PORT || 4000;


app.listen(PORT, '0.0.0.0', () => {

    console.log(
        `Product service running on port ${PORT}`
    );

});