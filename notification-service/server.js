import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 3005;

app.post("/notify", (req, res) => {
  const { type, message, orderId } = req.body;

  console.log("=================================");
  console.log("Notification received");
  console.log("Type:", type);
  console.log("Order ID:", orderId);
  console.log("Message:", message);
  console.log("=================================");

  res.json({
    success: true,
    message: "Notification sent",
  });
});

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});
