const express = require("express");
const router = express.Router();
const {
  getOwner,
  getCurrentRound,
  registerName,
  startLottery,
  addParticipant,
  getParticipants,
  getRound,
  drawWinner,
  getWinner
} = require("../controllers/lotteryController");

router.get("/owner", getOwner);
router.get("/current-round", getCurrentRound);

router.post("/register", registerName);
router.post("/start", startLottery);
router.post("/join", addParticipant);
router.post("/draw", drawWinner);

router.get("/participants/:roundId", getParticipants);
router.get("/round/:roundId", getRound);
router.get("/winner/:roundId", getWinner);

module.exports = router;