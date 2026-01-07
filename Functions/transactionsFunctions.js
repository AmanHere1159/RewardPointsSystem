const DB = require("../DatabasePool/transactionPool")

exports.makeTransaction = async (ans,dataToSend)=>{
    const currentBalance = ans[0];
    const deductedBalance = ans[1];
    const { amount, price, userId,transactionType ,description} = dataToSend;
    try {
    const transactionQuery = `INSERT INTO transactions ( userId, transactionAmount, transactionType,
     balanceBefore, balanceAfter , description)
     VALUES (?,?,?,?,?,?)`;
     const values = [userId,amount,transactionType,currentBalance,deductedBalance,description];

      //inserting into transaction table
      const [writeTransaction] = await DB.query(transactionQuery,values);
      return writeTransaction;
    } catch (error) {
        console.log("Inside transactionsFunction make transaction",error)
        return 500;
    }
}
exports.decimalChecker = async (dataToSend)=>{
    try {
        // extracting the data fom dataToSend
        let {      userId,
      transactionAmount,
      transactionType,
      balanceBefore,
      balanceAfter,
      description}=dataToSend
    //   extration finished
    let valuesToCheck =[
    transactionAmount,
    balanceAfter,
    balanceBefore]
    let ansArray = valuesToCheck.map((element)=>{
        if(element%1===0){
            element=element+0.0;
            element=parseFloat(element)
        return element;
        }
        return element;
    })
    // saving the decimal values back to dataToSend
    transactionAmount=ansArray[0],balanceAfter=ansArray[1],balanceBefore=ansArray[2];
    return { userId,
      transactionAmount,
      transactionType,
      balanceBefore,
      balanceAfter,
      description};
    } catch (error) {
        console.log("Inside transactionFunctions decimalChecker ",error);
        return 500;
    }

}
// for payment
exports.decimalCheckerPayment = async (dataToSend)=>{
    try {
        // extracting the data fom dataToSend
        let { amount, price, userId, transactionType, description}=dataToSend
    //   extration finished
    let valuesToCheck =[amount,price]
    let ansArray = valuesToCheck.map((element)=>{
        if(element%1===0){
        element=parseFloat(element)
        return element;
        }
        return element;
    })
    // saving the decimal values back to dataToSend
    amount=ansArray[0],price=ansArray[1];
    return { amount, price, userId, transactionType, description};
    } catch (error) {
        console.log("Inside transactionFunctions decimalChecker ",error);
        return 500;
    }

}
// actual creation of transcation
exports.actualTransaction = async (updateddataToSend)=>{
    try {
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
      return result
    } catch (error) {
        console.log("Inside transactionFunction actualTransaction",error)
        return 500;
    }

}