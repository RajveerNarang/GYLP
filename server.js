require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 4242;
const mongoUrl = process.env.MONGO_URI;

let db;
MongoClient.connect(mongoUrl, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then((client) => {
    db = client.db();
    console.log("Connected to MongoDB");
  })
  .catch((err) => console.error("MongoDB connection error", err));

// Routes
app.use("/api/leads", require("./routes/leads")({ db }));
app.use("/api/create-checkout-session", require("./routes/payments")({ db }));
app.use(
  "/api/webhooks/stripe",
  express.raw({ type: "application/json" }),
  require("./routes/payments").webhookHandler({ db })
);

// Basic health
app.get("/health", (req, res) => res.json({ ok: true, timestamp: Date.now() }));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
