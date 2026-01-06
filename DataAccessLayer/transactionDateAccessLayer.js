const rewardPointsDB = require("../DatabasePool/transactionPool");
const DB = require("../DatabasePool/transactionPool");
const {addRewardPoints,
  deductedRewardPoint,
  readRewardPoints,
  rewardPointsTypeChecker,} = require("../Functions/rewardFunctions");
const {makeTransactionFunction, decimalChecker, decimalCheckerPayment} = require("../Functions/transactionsFunctions");
const {
  cherkUserId,
  deductedBankBalance,
} = require("../Functions/userinfoFunctions");
// creating a transaction
const createTransaction = async (dataToSend) => {
  try {
    // check if transactionAmount,balanceAfter and balanceBefore are in decimal
    // if not in decimal convert them into decimal
    const updateddataToSend = await decimalChecker(dataToSend)
    // conversion ends here
    // if error occors in decimalChecker
    if(updateddataToSend===500){
      return updateddataToSend
    }
    // check if the userId exists
    const checkerQuery = `SELECT * FROM userinfo WHERE userId=?`;
    const [checkerResult] = await DB.query(checkerQuery, [updateddataToSend.userId]);
    // if userId exists in userinfo only then the transactio will be made
    if (checkerResult.length > 0) {
      const {
        userId,
        transactionAmount,
        transactionType,
        balanceBefore,
        balanceAfter,
        description,
      } = updateddataToSend;
      console.log("inside the DAL DATATOSAEND is =>", updateddataToSend);
      const query = `INSERT INTO transactions (userId, transactionAmount, transactionType,
     balanceBefore, balanceAfter ,description) VALUES (?,?,?,?,?,?)`;
      const values = [
        userId,
        transactionAmount,
        transactionType,
        balanceBefore,
        balanceAfter,
        description,
      ];
      const [result] = await DB.query(query, values);
      if (result.affectedRows > 0) {
        return 200;
      }
      return 401;
    }
    return 404; //userId does not exists in uersinfo
  } catch (error) {
    console.log("Inside transactionDataAccessLayer.js ERROR->", error);
    return 500;
  }
};
// readAllTransactions
const readAllTransaction = async () => {
  try {
    const query = `SELECT *FROM transactions`;
    const [result] = await DB.query(query);
    if (result.length > 0) {
      return result;
    }
    return 404;
  } catch (error) {
    console.log(`Inside readAllTransaction Data Access Layer ERROR:${error}`);
    return 500;
  }
};
// paymentByMoney
const payment = async (dataToSend) => {
  try {

    // console.log("inside DAL dataToSend is",dataToSend)
    // if not in decimal convert them into decimal
    const updateddataToSend = await decimalCheckerPayment(dataToSend)
    // conversion ends here
    // console.log("updateddataToSend is =>",updateddataToSend)
    // if error occors in decimalChecker
    if(updateddataToSend===500){
      return updateddataToSend;//for error
    }
// data is extracted from updateddataToSend
      const { amount, price, userId, transactionType, description } = updateddataToSend;

    // amount to be paid and entered amout should be equal
    if (amount === price) {
      try {
        // check if the user exists with the given userId
        const ans = await cherkUserId(userId, amount);
        if (ans.length > 0) {
          // make transaction with the given data
          const writeTransaction = await makeTransactionFunction(
            ans,
            updateddataToSend
          );

          if (writeTransaction.affectedRows > 0) {
            // if successfull update the bankBalance in userInfo table
            const writeInUserInfo = await deductedBankBalance(ans[1], userId);

            if (writeInUserInfo.affectedRows > 0) {
              //successfully updated the bank balance
              return await addRewardPoints(userId, amount);
            }
            return 402; //error updating bankBalance
          }
          return 401; // something went wrong in writtin in transition table
        }
        else if(ans==17){
          return 17;//bankBalance is 0 or less than 0
        }

        return 404; //userId does not exists in userinfo
      } catch (error) {
        console.log(
          `this is error inside payment amount===transaction${error}`
        );
        return 500;
      }
    } else if (amount > price) {
      return 12; //if entered amount is more than than amount to be paied
    } else if (amount < price) {
      return 13; //if entered amount is less than than amount to be paied
    }
  } catch (error) {
    console.log("Inside transactionDataAccessLayer payment ERROR=>", error);
    return 500;
  }
};
// paymentByRewardPoints
const paymentByRewardPoints = async (dataToSend) => {
  try {
        const {
      rewardPointsPrice,
      userId,
      transactionType,
      description,
      rewardPoints
    } = dataToSend;
    const result1 = await deductedRewardPoint(userId, rewardPoints,rewardPointsPrice);
    return result1
  } catch (error) {
    console.log("Inside DataAccessLayer in paymentByRewardPoints", error);
    return 500;
  }
};
// check reward Points
const checkRewardPoints = async (dataToSend) => {
  try {
    const { userId } = dataToSend;
    const result = await readRewardPoints(userId);
    return result;  
  } catch (error) {
    console.log("Inside DataAccessLayer in checkRewardPoints", error);
    return 500;
  }
};
const transactionDataAccessLayer = {
  createTransaction,
  readAllTransaction,
  payment,
  paymentByRewardPoints,
  checkRewardPoints,
};
module.exports = transactionDataAccessLayer;
