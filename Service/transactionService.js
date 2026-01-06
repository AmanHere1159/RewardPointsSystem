const transactionDataAccessLayer = require("../DataAccessLayer/transactionDateAccessLayer");

// create transactions
const makeTransaction = async (dataToSend)=>{
if(!dataToSend.userId ||!dataToSend.transactionAmount||
    !dataToSend.transactionType||!dataToSend.balanceBefore ||
    !dataToSend.balanceAfter ||!dataToSend.description){
        return 403;
    }
    return await transactionDataAccessLayer.createTransaction(dataToSend)
}
// read all transactions
const readAllTransaction = async ()=>{
    return await transactionDataAccessLayer.readAllTransaction();
}
// payment
const payment = async (dataToSend)=>{
  if(!dataToSend.price||!dataToSend.amount||!dataToSend.description||
    !dataToSend.userId||!dataToSend.transactionType){
    return 403;
  }
  return await transactionDataAccessLayer.payment(dataToSend);
}
// but product by reward points
const paymentByRewardPoints = async (dataToSend)=>{
    if(!dataToSend.rewardPointsPrice||!dataToSend.rewardPoints||!dataToSend.description||
    !dataToSend.userId||!dataToSend.transactionType && dataToSend.transactionType==="RewardPoints"){
    return 403;
  }
  return await transactionDataAccessLayer.paymentByRewardPoints(dataToSend)
}
//check reward Points
const checkRewardPoints = async (dataToSend)=>{
  if(!dataToSend.userId){
    return 403;//userId is missing
  }
  return await transactionDataAccessLayer.checkRewardPoints(dataToSend);
}

const Service = {makeTransaction,readAllTransaction,payment,paymentByRewardPoints,checkRewardPoints}
module.exports = Service;