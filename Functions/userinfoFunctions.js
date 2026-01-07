const DB = require("../DatabasePool/transactionPool");
exports.checkerUserIdInUserinfo = async (userId)=>{
      const checkerQuery = `SELECT * FROM userinfo WHERE userId=?`;
    const [checkerResult] = await DB.query(checkerQuery, [userId]);
    return checkerResult;
}

exports.checkUserId = async (userId, amount) => {
  try {
    const readQuery = `SELECT * FROM userinfo Where userId=?`;
    const [readUser] = await DB.query(readQuery, [userId]);
    if (readUser.length > 0) {
      let currentBalance = readUser[0].bankBalance;
      let  deductedBalance=0;
      if (currentBalance < 0) {
        return 17; //return 17 if o or less bank balance
      }
      else if((currentBalance-amount)<0){
         return 17;
      }
      deductedBalance = currentBalance - amount;
      return [currentBalance, deductedBalance];
    }
    return 404; //user not found with userId
  } catch (error) {
    console.log("Inside userinfoFunction cherkUserId ", error);
    return 500; //internal server error
  }
};
// update banlBalance
exports.deductedBankBalance = async (deductedBalance, userId) => {
  try {
    const bankBalanceUpdateQuery = `UPDATE userinfo SET bankBalance=? WHERE userId=?`;
    const bankBalanceValues = [deductedBalance, userId];
    const [writeInUserInfo] = await DB.query(
      bankBalanceUpdateQuery,
      bankBalanceValues
    );
    return writeInUserInfo;
  } catch (error) {
    console.log("Inside userinfoFunction deductedBankBlance ", error);
    return 500;
  }
};
