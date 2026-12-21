const express = require("express");

const {
  seedA2ZProblems,
} = require("../controllers/a2zSeedController");

const router = express.Router();

router.post(
  "/problems",
  seedA2ZProblems
);

module.exports = router;