const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    soilMoisture: "45%",
    status: "Optimal",
    humidity: "60%",
  });
});

module.exports = router;
