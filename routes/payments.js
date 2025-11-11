// routes/payments.js

module.exports = ({ db }) => {
  const router = express.Router();
  const users = () => db.collection("users");
  const memberships = () => db.collection("memberships");

  router.post("/", async (req, res) => {
    // create checkout session
    const { plan } = req.body;
    // map plan -> price id (create products/prices in Stripe dashboard)
    const priceMap = {
      monthly: process.env.STRIPE_PRICE_MONTHLY,
      quarterly: process.env.STRIPE_PRICE_QUARTERLY,
      yearly: process.env.STRIPE_PRICE_YEARLY,
    };
    const price = priceMap[plan] || process.env.STRIPE_PRICE_MONTHLY;

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: [{ price, quantity: 1 }],
        success_url: `${YOUR_DOMAIN}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${YOUR_DOMAIN}/cancelled`,
      });
      res.json({ url: session.url });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "stripe error" });
    }
  });

  // export webhook handler separately because we used express.raw in server.js for signature verification
  module.exports.webhookHandler =
    ({ db }) =>
    async (req, res) => {
      const sig = req.headers["stripe-signature"];
      let event;
      try {
        event = stripe.webhooks.constructEvent(
          req.body,
          sig,
          process.env.STRIPE_WEBHOOK_SECRET
        );
      } catch (err) {
        console.error("Webhook signature error", err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
      }

      if (event.type === "checkout.session.completed") {
        const session = event.data.object;
        // TODO: create user & membership in DB
        // Example: create user with email from session.customer_details.email and generate temp password
        const email = session.customer_details?.email || "no-email";
        const tempPass = Math.random().toString(36).slice(-8);
        const bcrypt = require("bcrypt");
        const hashed = await bcrypt.hash(tempPass, 10);
        const userRes = await users().insertOne({
          email,
          passwordHash: hashed,
          createdAt: new Date(),
          role: "member",
        });

        // membership duration (example: 1 month for monthly)
        const plan = session.display_items?.[0]?.custom?.name || "monthly";
        const start = new Date();
        const end = new Date();
        end.setMonth(end.getMonth() + 1);
        await memberships().insertOne({
          userId: userRes.insertedId,
          plan,
          start,
          end,
          status: "active",
        });

        // TODO: send credentials via email & SMS using utils/notify
        const notify = require("../utils/notify");
        await notify.sendCredentials({
          email,
          phone: session.customer_details?.phone,
          userId: userRes.insertedId.toString(),
          password: tempPass,
        });
      }

      res.json({ received: true });
    };

  return router;
};
