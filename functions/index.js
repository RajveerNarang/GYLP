const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();
const stripe = require("stripe")(functions.config().stripe.secret);
const sendgrid = require("@sendgrid/mail");
sendgrid.setApiKey(functions.config().sendgrid.key);

const express = require("express");
const app = express();
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const { plan } = req.body;
  // map to price ids in functions.config().stripe
  const price =
    functions.config().stripe[plan] || functions.config().stripe.monthly;
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [{ price, quantity: 1 }],
    success_url: "https://yourdomain/thank-you",
    cancel_url: "https://yourdomain/cancelled",
  });
  res.json({ url: session.url });
});

// Stripe webhook
app.post("/webhook", express.raw({ type: "application/json" }), (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      functions.config().stripe.webhook_secret
    );
  } catch (err) {
    return res.status(400).send(`Webhook error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    // create user and membership in Firestore
    const email = session.customer_details.email || "no-email";
    const tempPass = Math.random().toString(36).slice(-8);
    // Create user in Firestore (use Firebase Auth admin if you want to create real auth user)
    db.collection("users").add({
      email,
      tempPass,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });
    // send email via SendGrid
    sendgrid.send({
      to: email,
      from: "noreply@steeptemple.com",
      subject: "Your account",
      text: `...`,
    });
  }
  res.json({ received: true });
});

exports.app = functions.https.onRequest(app);
