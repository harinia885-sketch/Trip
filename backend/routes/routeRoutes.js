const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      badge: "Recommended",
      badgeColor: "#4f46e5",
      steps: [
        {
          icon: "🚂",
          label: "Train",
          sub: "Coimbatore → Chennai",
          time: "5h 10m",
        },
      ],
      totalTime: "7h 25m",
      totalCost: "₹620",
      onTime: "92%",
      delay: "Low Delay Risk",
      delayColor: "#22c55e",
      crowd: "Low Crowd",
      crowdColor: "#22c55e",
      seat: "Seat Avail: 78%",
      tags: ["Carbon Friendly", "Women Safe"],
    },
  ]);
});

module.exports = router;