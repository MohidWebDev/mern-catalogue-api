import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./model/Product.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE", "PUT"],
  }),
);

async function ConnectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");
    await seedDB();
  } catch (err) {
    console.error("MongoDB Connection Error:", err);
  }
}

// Seed initial products if the collection is empty
async function seedDB() {
  const count = await Product.countDocuments();
  if (count > 0) return;

  const initialProducts = [
    {
      id: "1",
      productName: "Industrial Lamp",
      price: 12500,
      imageUrl:
        "https://images.unsplash.com/photo-1585597647877-6eaa01bf9a05?w=500&auto=format&fit=crop&q=60",
      description:
        "A heavy-duty, matte-black steel lamp with an adjustable neck. Designed to provide focused lighting for late-night coding sessions.",
    },
    {
      id: "2",
      productName: "Leather Armchair",
      price: 83000,
      imageUrl:
        "https://images.unsplash.com/photo-1617364852223-75f57e78dc96?w=500&auto=format&fit=crop&q=60",
      description:
        "Crafted from premium top-grain leather that ages beautifully. This armchair offers superior lumbar support for maximum comfort.",
    },
    {
      id: "3",
      productName: "Mechanical Watch",
      price: 41500,
      imageUrl:
        "https://images.unsplash.com/photo-1657235895095-e043ce2ebf41?w=500&auto=format&fit=crop&q=60",
      description:
        "A precision-engineered timepiece featuring a transparent back to showcase the intricate gear movements. Water-resistant up to 50 meters.",
    },
    {
      id: "4",
      productName: "Concrete Planter",
      price: 6900,
      imageUrl:
        "https://images.unsplash.com/photo-1463320898484-cdee8141c787?w=500&auto=format&fit=crop&q=60",
      description:
        "Hand-poured architectural concrete with a smooth, raw finish. A perfect contrast for vibrant green succulents or indoor ferns.",
    },
    {
      id: "5",
      productName: "Vintage Camera",
      price: 35000,
      imageUrl:
        "https://images.unsplash.com/photo-1595401735913-4ca17c66e755?w=500&auto=format&fit=crop&q=60",
      description:
        "A restored 35mm film classic. Perfect for enthusiasts who appreciate the tactile feel of manual focus and analog photography.",
    },
    {
      id: "6",
      productName: "Minimalist Desk",
      price: 28000,
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1711051475117-f3a4d3ff6778?w=500&auto=format&fit=crop&q=60",
      description:
        "A solid wood surface paired with slim metal legs. Provides a clutter-free environment to boost your productivity and focus.",
    },
    {
      id: "7",
      productName: "Studio Headphones",
      price: 55500,
      imageUrl:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
      description:
        "High-fidelity audio drivers with noise-canceling technology. Engineered for producers and audiophiles seeking crystal clear sound.",
    },
    {
      id: "8",
      productName: "Ceramic Teapot",
      price: 4500,
      imageUrl:
        "https://images.unsplash.com/photo-1600126303431-3814a3fd54eb?w=500&auto=format&fit=crop&q=60",
      description:
        "Hand-glazed ceramic with a heat-resistant handle. Its minimalist design makes it a centerpiece for any modern kitchen counter.",
    },
  ];

  await Product.insertMany(initialProducts);
  console.log("Database seeded with initial products.");
}

ConnectDB();

// Health check
app.get("/", (req, res) => {
  res.send("API is running.");
});

// GET all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Error fetching products", error: err });
  }
});

// GET single product by custom id field
app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findOne({ id: id });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Error fetching product", error: err });
  }
});

// POST create new product
app.post("/products", async (req, res) => {
  try {
    const { productName, price, imageUrl, description } = req.body;

    // Auto-generate a unique string id
    const count = await Product.countDocuments();
    const newId = String(count + 1 + Date.now()).slice(-8);

    const newProduct = new Product({
      id: newId,
      productName,
      price,
      imageUrl,
      description,
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: "Error creating product", error: err });
  }
});

// PUT update product by custom id
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, price, imageUrl, description } = req.body;

    const updatedProduct = await Product.findOneAndUpdate(
      { id: id },
      { productName, price, imageUrl, description },
      { new: true },
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: "Error updating product", error: err });
  }
});

// DELETE product by custom id
app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findOneAndDelete({ id: id });

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: "Error deleting product", error: err });
  }
});

app.listen(5050, () => {
  console.log("Server is running at port 5050");
});
