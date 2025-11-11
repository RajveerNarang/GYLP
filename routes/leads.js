const express = require("express");
module.exports = ({ db }) => {
  const router = express.Router();
  const leads = () => db.collection("leads");

  router.post("/", async (req, res) => {
    try {
      const payload = req.body;
      payload.createdAt = new Date();
      const r = await leads().insertOne(payload);
      // TODO: notify staff via SMS/Email (call utils/notify)
      res.status(201).json({ id: r.insertedId });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "server error" });
    }
  });

  router.get("/", async (req, res) => {
    const rows = await leads()
      .find()
      .sort({ createdAt: -1 })
      .limit(100)
      .toArray();
    res.json(rows);
  });

  return router;
};
