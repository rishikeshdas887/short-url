const express = require("express");
const {
  handlecreateShortUrl,
  handleGetAnalytics,
} = require("../controllers/url");

const router = express.Router();

router.post("/", handlecreateShortUrl);

router.get("/analytics/:shortId", handleGetAnalytics);
module.exports = router;
