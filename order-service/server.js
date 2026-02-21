import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 3003;

/*
In-memory orders storage
*/
let orders = [];

app.post("/orders", async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    /*
        Reserve inventory
        */
    await axios.post("http://localhost:3004/inventory/reserve", {
      productId,
      quantity,
    });

    /*
        Create order
        */
    const newOrder = {
      id: orders.length + 1,
      productId,
      quantity,
      status: "CONFIRMED",
      createdAt: new Date(),
    };

    orders.push(newOrder);

    /*
        Send notification
        */
    await axios.post("http://localhost:3005/notify", {
      type: "ORDER_CONFIRMATION",
      orderId: newOrder.id,
      message: "Your order has been confirmed",
    });

    res.status(201).json({
      success: true,
      data: newOrder,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.response?.data?.message || "Order failed",
    });
  }
});

app.get("/orders", (req, res) => {
  res.json({
    success: true,
    data: orders,
  });
});

app.get("/orders/:id", (req, res) => {
  const orderId = parseInt(req.params.id);

  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  res.json({
    success: true,
    data: order,
  });
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});
