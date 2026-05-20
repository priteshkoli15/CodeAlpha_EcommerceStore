const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    image: "https://via.placeholder.com/200"
  },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    image: "https://via.placeholder.com/200"
  },
  {
    id: 3,
    name: "Headphones",
    price: 3000,
    image: "https://via.placeholder.com/200"
  }
];

// GET PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// REGISTER
app.post("/register", (req, res) => {

  const user = req.body;

  let users = [];

  if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json"));
  }

  users.push(user);

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({ message: "User Registered Successfully" });
});

// LOGIN
app.post("/login", (req, res) => {

  const { email, password } = req.body;

  if (!fs.existsSync("users.json")) {
    return res.json({ success: false });
  }

  const users = JSON.parse(fs.readFileSync("users.json"));

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// PLACE ORDER
app.post("/order", (req, res) => {

  const order = req.body;

  let orders = [];

  if (fs.existsSync("orders.json")) {
    orders = JSON.parse(fs.readFileSync("orders.json"));
  }

  orders.push(order);

  fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));

  res.json({ message: "Order Placed Successfully" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});