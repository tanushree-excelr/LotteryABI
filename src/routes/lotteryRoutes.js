const express = require('express');
const router = express.Router();
const {
  getActiveRound,
  getRoundHistory,
  getUserTickets,
  getUserWins,
  getTreasuryStats,
  getOwner,
  getCurrentRound,
  registerName,
  startLottery,
  addParticipant,
  getParticipants,
  getRound,
  drawWinner,
  getWinner,
  getParticipantNames,
  getRegisteredAddresses,
  getRegisteredNames
} = require('../controllers/lotteryController');

router.get('/active', getActiveRound);
router.get('/history', getRoundHistory);
router.get('/tickets/:address', getUserTickets);
router.get('/wins/:address', getUserWins);
router.get('/treasury', getTreasuryStats);

// Merged Blockchain Endpoints
router.get('/owner', getOwner);
router.get('/current-round', getCurrentRound);
router.post('/register', registerName);
router.post('/start', startLottery);
router.post('/join', addParticipant);
router.post('/draw', drawWinner);
router.get('/participants/:roundId', getParticipants);
router.get('/round/:roundId', getRound);
router.get('/winner/:roundId', getWinner);

// New Dynamic Array Endpoints
router.get('/participant-names/:roundId', getParticipantNames);
router.get('/registered-addresses', getRegisteredAddresses);
router.get('/registered-names', getRegisteredNames);

module.exports = router;