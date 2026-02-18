const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    soilMoisture: "45%",
    humidity: "60%",
    temperature: "28°C"
  });
});

module.exports = router;
