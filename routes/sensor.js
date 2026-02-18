const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    soilMoisture: "45%",
    status: "Optimal",
  });
});

module.exports = router;
