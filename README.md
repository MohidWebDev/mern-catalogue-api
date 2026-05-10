# 🛒 MERN Catalogue — Backend API

> REST API for the MERN Catalogue App. Handles all product data with full CRUD operations.

---

## 🔗 Related Repository

This is the **backend** half of a two-part project.
👉 **Frontend repo:** [mern-catalogue-client](https://github.com/MohidWebDev/mern-catalogue-client.git)

---

## 🛠️ Tech Stack

| Technology | Purpose                         |
| ---------- | ------------------------------- |
| Node.js    | Runtime environment             |
| Express.js | Web framework & routing         |
| MongoDB    | Database                        |
| Mongoose   | MongoDB object modeling         |
| dotenv     | Environment variable management |
| CORS       | Cross-origin request handling   |

---

## 📁 Folder Structure

```
PROJECT01/
├── model/
│   └── Product.js      # Mongoose schema for a product
├── .env                # Secret config (NOT pushed to GitHub)
├── .gitignore
├── index.mjs           # Main server file — routes, DB connection
├── package.json
└── package-lock.json
```

---

## ⚙️ Local Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/mern-catalogue-api.git
cd mern-catalogue-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create your `.env` file

Create a file named `.env` in the root folder and add:

```
MONGODB_URI=your_mongodb_connection_string_here
```

> Get your connection string from [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)

### 4. Run the server

```bash
node index.mjs
```

Server starts at: **http://localhost:5050**

---

## 🌱 Auto Seeding

On first run, if the database is empty, the server **automatically inserts 8 products**. No manual setup needed.

---

## 📡 API Endpoints

Base URL: `http://localhost:5050`

| Method | Endpoint        | Description          |
| ------ | --------------- | -------------------- |
| GET    | `/products`     | Get all products     |
| GET    | `/products/:id` | Get a single product |
| POST   | `/products`     | Add a new product    |
| PUT    | `/products/:id` | Update a product     |
| DELETE | `/products/:id` | Delete a product     |

### Example POST body

```json
{
  "productName": "Industrial Lamp",
  "price": 12500,
  "imageUrl": "https://example.com/image.jpg",
  "description": "A sturdy lamp for late-night coding."
}
```

---

## 🔐 Environment Variables

| Variable      | Description                          |
| ------------- | ------------------------------------ |
| `MONGODB_URI` | Your MongoDB Atlas connection string |

---

## 👤 Author

**Mohid Yaseen**
GitHub: [@MohidWebDev](https://github.com/MohidWebDev)
