const contract = require("../config/contract");

console.log("Controller Loaded");
console.log("Owner Type:", typeof contract.owner);

exports.getOwner = async (req, res) => {
  try {
    const owner = await contract.owner();

    res.status(200).json({
      success: true,
      owner,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getCurrentRound = async (req, res) => {
  try {
    const roundId = await contract.currentRoundId();

    res.status(200).json({
      success: true,
      roundId: roundId.toString(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.registerName = async (req, res) => {
  try {
    const { name } = req.body;

    const tx = await contract.registerName(name);
    await tx.wait();

    res.status(200).json({
      success: true,
      message: "Name registered successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.startLottery = async (req, res) => {
  try {
    const tx = await contract.startLottery();
    await tx.wait();

    res.status(200).json({
      success: true,
      message: "Lottery started successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.addParticipant = async (req, res) => {
  try {
    const tx = await contract.addParticipant();
    await tx.wait();

    res.status(200).json({
      success: true,
      message: "Participant added successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.addParticipantByOperator = async (req, res) => {
  try {
    const { participant, name } = req.body;

    const tx = await contract.addParticipantByOperator(
      participant,
      name
    );

    await tx.wait();

    res.status(200).json({
      success: true,
      message: "Participant added by operator successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.addParticipantsBatch = async (req, res) => {
  try {
    const { participantsList, names } = req.body;

    const tx = await contract.addParticipantsBatch(
      participantsList,
      names
    );

    await tx.wait();

    res.status(200).json({
      success: true,
      message: "Batch participants added successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getParticipants = async (req, res) => {
  try {
    const { roundId } = req.params;

    const participants = await contract.getParticipants(roundId);

    res.status(200).json({
      success: true,
      participants,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getParticipantNames = async (req, res) => {
  try {
    const { roundId } = req.params;
    console.log("Fetching participant names for round:", roundId);
    const names = await contract.getParticipantNames(roundId);
    console.log("Participant Names:", names);
    res.status(200).json({
      success: true,
      names,
    });
  } catch (error) {
    console.error("Error fetching participant names:", error);
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getRound = async (req, res) => {
  try {
    const { roundId } = req.params;

    const round = await contract.getRound(roundId);

    res.status(200).json({
      success: true,
      round: {
        endTime: round.endTime.toString(),
        status: round.status.toString(),
        winner: round.winner,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.drawWinner = async (req, res) => {
  try {
    const tx = await contract.drawWinner();
    await tx.wait();

    res.status(200).json({
      success: true,
      message: "Winner selected successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getWinner = async (req, res) => {
  try {
    const { roundId } = req.params;

    const winnerName = await contract.getWinnerName(roundId);

    res.status(200).json({
      success: true,
      winnerName,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getRegisteredNames = async (req, res) => {
  try {
    const names = await contract.getRegisteredNames();

    res.status(200).json({
      success: true,
      names,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

exports.getRegisteredAddresses = async (req, res) => {
  try {
    const addresses = await contract.getRegisteredAddresses();

    res.status(200).json({
      success: true,
      addresses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.reason || error.message,
    });
  }
};

// Dummy handlers
exports.getActiveRound = (req, res) => {
  res.json({ success: true, message: "Not implemented" });
};

exports.getRoundHistory = (req, res) => {
  res.json({ success: true, message: "Not implemented" });
};

exports.getUserTickets = (req, res) => {
  res.json({ success: true, message: "Not implemented" });
};

exports.getUserWins = (req, res) => {
  res.json({ success: true, message: "Not implemented" });
};

exports.getTreasuryStats = (req, res) => {
  res.json({ success: true, message: "Not implemented" });
};