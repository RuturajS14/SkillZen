const express = require("express");

const router = express.Router();

const {
  checkAnswer,
} = require("../controllers/answerController");

router.post("/", checkAnswer);

module.exports = router;