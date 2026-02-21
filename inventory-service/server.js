import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());

const PORT = 3004;

/*
Inventory storage
productId → stock
*/
let inventory = [
  {
    productId: 1,
    stock: 10,
  },
  {
    productId: 2,
    stock: 5,
  },
  {
    productId: 3,
    stock: 20,
  },
];

app.get("/inventory/:productId", (req, res) => {
  const productId = parseInt(req.params.productId);

  const item = inventory.find((i) => i.productId === productId);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Inventory not found",
    });
  }

  res.json({
    success: true,
    data: item,
  });
});

app.post("/inventory/reserve", (req, res) => {
  const { productId, quantity } = req.body;

  const item = inventory.find((i) => i.productId === productId);

  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Product inventory not found",
    });
  }

  if (item.stock < quantity) {
    return res.status(400).json({
      success: false,
      message: "Insufficient stock",
    });
  }

  item.stock -= quantity;

  res.json({
    success: true,
    message: "Stock reserved",
    data: item,
  });
});

app.listen(PORT, () => {
  console.log(`Inventory Service running on port ${PORT}`);
});
