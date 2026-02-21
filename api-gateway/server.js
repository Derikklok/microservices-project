import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

const SERVICES = {
  PRODUCT_SERVICE: "http://localhost:3002",
  ORDER_SERVICE: "http://localhost:3003",
  INVENTORY_SERVICE: "http://localhost:3004",
};

/*
Products route
*/
app.get("/products", async (req, res) => {
  try {
    const response = await axios.get(`${SERVICES.PRODUCT_SERVICE}/products`);

    res.json(response.data);
  } catch {
    res.status(500).json({
      success: false,
      message: "Product Service unavailable",
    });
  }
});

/*
Create order route
*/
app.post("/orders", async (req, res) => {
  try {
    const response = await axios.post(
      `${SERVICES.ORDER_SERVICE}/orders`,
      req.body,
    );

    res.status(response.status).json(response.data);
  } catch (error) {
    res.status(error.response?.status || 500).json(
      error.response?.data || {
        success: false,
        message: "Order Service unavailable",
      },
    );
  }
});

/*
Get orders route
*/
app.get("/orders", async (req, res) => {
  try {
    const response = await axios.get(`${SERVICES.ORDER_SERVICE}/orders`);

    res.json(response.data);
  } catch {
    res.status(500).json({
      success: false,
      message: "Order Service unavailable",
    });
  }
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
});
