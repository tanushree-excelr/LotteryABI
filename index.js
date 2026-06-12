const { ethers } = require('ethers');

const provider = new ethers.JsonRpcProvider(
  'https://testnetrpc.mstblockchain.com'
);

const signer = new ethers.Wallet(

    
  '31ae8082a4c7e148e6fcbaddcc8bd458f0e56ac74ceef4f66f45559c350c4225',
  provider
);

const contractAddress = '0x3fe65E4Ef2B3cC96ec80aC07ceda250C4DA4b290';

const abi = [
  {
    type: 'constructor',
    inputs: [
      {
        name: '_roundDuration',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'addParticipant',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'currentRoundId',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'drawWinner',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'getParticipants',
    inputs: [
      {
        name: 'roundId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'address[]',
        internalType: 'address[]',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getRound',
    inputs: [
      {
        name: 'roundId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'tuple',
        internalType: 'struct LotteryContract.Round',
        components: [
          {
            name: 'endTime',
            type: 'uint64',
            internalType: 'uint64',
          },
          {
            name: 'status',
            type: 'uint8',
            internalType: 'enum LotteryContract.Status',
          },
          {
            name: 'winner',
            type: 'address',
            internalType: 'address',
          },
        ],
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'getWinnerName',
    inputs: [
      {
        name: 'roundId',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'hasEntered',
    inputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'bool',
        internalType: 'bool',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'owner',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'registerName',
    inputs: [
      {
        name: '_name',
        type: 'string',
        internalType: 'string',
      },
    ],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'roundDuration',
    inputs: [],
    outputs: [
      {
        name: '',
        type: 'uint256',
        internalType: 'uint256',
      },
    ],
    stateMutability: 'view',
  },
  {
    type: 'function',
    name: 'startLottery',
    inputs: [],
    outputs: [],
    stateMutability: 'nonpayable',
  },
  {
    type: 'function',
    name: 'walletToName',
    inputs: [
      {
        name: '',
        type: 'address',
        internalType: 'address',
      },
    ],
    outputs: [
      {
        name: '',
        type: 'string',
        internalType: 'string',
      },
    ],
    stateMutability: 'view',
  },
];

const contract=new ethers.Contract(contractAddress,abi,signer);

async function main(){
try{
console.log('Wallet:',signer.address);

const balance=await provider.getBalance(signer.address);
console.log('Wallet Balance:',ethers.formatEther(balance),'MST');

if(balance===0n){
console.warn('WARNING: Wallet has 0 MST. Transactions will fail due to insufficient gas funds.');
}

const owner=await contract.owner();
console.log('Contract Owner:',owner);

const isOwner=signer.address.toLowerCase()===owner.toLowerCase();
console.log('Is Current Wallet Owner?:',isOwner);

const roundDuration=await contract.roundDuration();
console.log('Round Duration (seconds):',roundDuration.toString());

const registeredName=await contract.walletToName(signer.address);
if(!registeredName||registeredName===''){
console.log('Name not registered yet. Registering "Tanushree"...');
if(balance>0n){
const tx=await contract.registerName('Tanushree');
await tx.wait();
console.log('Name Registered Successfully');
}
else{
console.log('Skipping registerName: Insufficient balance for transaction.');
}
}else{
console.log('Name already registered:',registeredName);
}

let roundId=await contract.currentRoundId();
console.log('Current Round ID:',roundId.toString());

let tx;
if(roundId===0n||roundId===0){
if(isOwner){
console.log('No round exists. Starting lottery...');
if(balance>0n){
tx=await contract.startLottery();
await tx.wait();
console.log('Lottery Started');
roundId=await contract.currentRoundId();
}else{
console.log('Skipping startLottery: Insufficient balance for transaction.');
}
}else{
console.log('No round exists, but only the owner can start the lottery. Skipping startLottery.');
}
}else{
const round=await contract.getRound(roundId);
if(round.status===1n||round.status===1){
if(isOwner){
console.log('Current round is completed. Starting a new round...');
if(balance>0n){
tx=await contract.startLottery();
await tx.wait();
console.log('New Lottery Started');
roundId=await contract.currentRoundId();
}else{
console.log('Skipping startLottery: Insufficient balance for transaction.');
}
}else{
console.log('Current round is completed, but only the owner can start a new round. Skipping startLottery.');
}
}else{
console.log('Active round is already open:',roundId.toString());
}
}

if(roundId>0n){
const entered=await contract.hasEntered(roundId,signer.address);
console.log('Has entered round:',entered);

if(!entered){
console.log('Entering lottery...');
if(balance>0n){
tx=await contract.addParticipant();
await tx.wait();
console.log('Participant Added');
}else{
console.log('Skipping addParticipant: Insufficient balance for transaction.');
}
}else{
console.log('Already entered the current round.');
}

const participants=await contract.getParticipants(roundId);
console.log('Participants in Round:',participants);

const round=await contract.getRound(roundId);
console.log('Round Details:',{
endTime:round.endTime.toString(),
status:round.status.toString(),
winner:round.winner
});

const blockNum=await provider.getBlockNumber();
const currentBlock=await provider.getBlock(blockNum);
const currentTimestamp=BigInt(currentBlock.timestamp);

console.log('Current network timestamp:',currentTimestamp.toString());
console.log('Round end timestamp:',round.endTime.toString());

if(round.status===0n||round.status===0){
if(currentTimestamp>round.endTime){
if(participants.length>0){
if(isOwner){
console.log('Drawing winner...');
if(balance>0n){
tx=await contract.drawWinner();
await tx.wait();
console.log('Winner Selected');

const winnerName=await contract.getWinnerName(roundId);
const updatedRound=await contract.getRound(roundId);
console.log('Winner Address:',updatedRound.winner);
console.log('Winner Name:',winnerName);
}else{
console.log('Skipping drawWinner: Insufficient balance for transaction.');
}
}else{
console.log('Round has ended and has participants, but only the owner can call drawWinner. Skipping.');
}
}else{
console.log('Cannot draw winner: No participants entered in this round.');
}
}else{
const remainingSeconds=round.endTime-currentTimestamp;
console.log(`Cannot draw winner yet. The round has not ended. Time remaining: ${remainingSeconds} seconds.`);
}
}else{
const winnerName=await contract.getWinnerName(roundId);
console.log('Winner Address:',round.winner);
console.log('Winner Name:',winnerName);
}
}else{
console.log('No round is active. Unable to perform participant entry checks.');
}

}catch(error){
console.error('Error occurred:',error.reason||error.shortMessage||error.message||error);
}
}

main();