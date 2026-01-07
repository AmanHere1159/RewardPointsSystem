const { decimalChecker, decimalCheckerPayment } = require("../Functions/transactionsFunctions");
const Service = require("../Service/transactionService");
// make transactions
exports.makeTransaction = async (req, res) => {
  try {
    const {
      userId,
      transactionAmount,
      transactionType,
      balanceBefore,
      balanceAfter,
      description,
    } = req.body;
if (
  typeof(userId) !== 'number' ||
  typeof(transactionAmount) !== 'number' ||
  typeof(transactionType) !== 'string' ||
  (typeof(balanceBefore) !== 'number' && typeof(balanceBefore) !== 'bigint') ||
  (typeof(balanceAfter) !== 'number' && typeof(balanceAfter) !== 'bigint') ||
  typeof(description) !== 'string'
) {
  return res.status(400).json({ message: "Please enter a valid datatype" });
}


    // sssssssssssssssssssssssssssssssssssssssssssssssssssssssss

    // sssssssssssssssssssssssssssssssssssssssssssssssssssssssss

    //  console.log(" 1->",transactionId," 2->", userId,"3->", transactionAmount," 4->",
    //     transactionDate," 5->", transactionType," 6->", balanceBefore," 7->", balanceAfter,)

    const dataToSend = {
      userId,
      transactionAmount,
      transactionType,
      balanceBefore,
      balanceAfter,
      description,
    };
    
    //  const result = await decimalChecker(dataToSend);
    const result = await Service.makeTransaction(dataToSend);
    if (result === 200) {
      res.status(201).json({status:"OK",code:201, message: "Transaction Created successhully" });
    } else if (result === 403) {
      res.status(403).json({status:"ERROR",code:403, message: "Some fields are missing" });
    } else if (result === 404) {
      res.status(404).json({status:"ERROR",code:404, message: "User does not exists" });
    } else if (result === 401) {
      res.status(401).json({status:"ERROR",code:201, message: "Something went wrong" });
    } else {
      res.status(500).json({status:"ERROR",code:500, message: "Internal server error" });
    }
  } catch (error) {
    console.log(`error is ${error}`);
    res.status(501).json({status:"ERROR",code:500, message: "Internal server error" });
  }
};

//  real all transactions
exports.readAllTransaction = async (req, res) => {
  try {
    const result = await Service.readAllTransaction();
    if (result === 401) {
      res
        .status(401)
        .json({status:"ERROR",code:200, message: "Something went wrong. Please try again later" });
    } else if (result === 403) {
      res.status(403).json({status:"ERROR",code:200, message: "Some fields are missing" });
    } else if (result === 404) {
      res.status(404).json({status:"ERROR",code:200, message: "User does not exists" });
    } else if (result) {
      res
        .status(200)
        .json({ message: "Here are all transactions", Data: result });
    } else {
      res.status(500).json({status:"ERROR",code:200, message: "Internal server error" });
    }
  } catch (error) {
    console.log(
      `Inside the readAllTransaction in transactionController ERROR=>${error}`
    );
    res.status(501).json({status:"ERROR",code:200, message: "Internal server error" });
  }
};
// deduct amount(Money) form the before and
exports.paymentByMoney = async (req, res) => {
  try {
    const { url } = req;
    let amount = url.split("/").pop();
    amount = Number(amount);
    const { price, userId, transactionType, description } = req.body;
// checking the datatype of thr given values
if (
  typeof(userId) !== 'number' ||
  typeof(price) !== 'number' ||
   typeof(amount) !== 'number' ||
  typeof(transactionType) !== 'string' ||
  typeof(description) !== 'string'
) {
  return res.status(400).json({status:"ERROR",code:400, message: "Please enter a valid data" });
}
// checking finished

    const dataToSend = { amount, price, userId, transactionType, description };
    // const result = await decimalCheckerPayment(dataToSend);
    const result = await Service.payment(dataToSend);
    if (result === 401) {
      res
        .status(401)
        .json({status:"ERROR",code:401, message: "Something went wrong. Please try again later" });
    } else if (result === 12) {
      res.status(422).json({status:"ERROR",code:422,
        message: "Entered Quantity is Too High.Please enter the correct amount",
      });
    } else if (result === 13) {
      res.status(421).json({status:"ERROR",code:422,
        message: "Entered Quantity is Too low.Please enter the correct amount",
      });
    } else if (result === 403) {
      res.status(403).json({status:"ERROR",code:403, message: "Some Fields are missing !!" });
    } else if (result === 17) {
      res.status(403).json({status:"ERROR",code:402, message: "Low Bank Balance" });
    } else if (result === 404) {
      res.status(404).json({status:"ERROR",code:404, message: "User does not exists" });
    } else if (result == 200) {
      res.status(200).json({status:"OK",code:200, message: "Purchase made successfully" });
    } else {
      res.status(500).json({status:"ERROR",code:500, message: "Internal server error" });
    }
  } catch (error) {
    console.log("Controller error", error);
    res.status(501).json({status:"ERROR",code:501,message: "Internal server error" });
  }
};
// deduct reward points
exports.paymentByRewardPoints = async (req, res) => {
  try {
    const { url } = req;
    let rewardPoints = url.split("/").pop();
    rewardPoints = Number(rewardPoints);
    const {rewardPointsPrice, userId, transactionType, description } =
      req.body;
      // checking the datatype of thr given values
if (
  typeof(rewardPointsPrice) !== 'number'||
  typeof(userId) !== 'number' ||
  typeof(transactionType) !== 'string' ||
  typeof(description) !== 'string'||
     typeof(rewardPoints) !== 'number'
) {
  return res.status(400).json({status:"ERROR",code:400, message: "Please enter a valid data" });
}
// checking finished
    const dataToSend = {
     rewardPointsPrice,
      userId,
      transactionType,
      description,
         rewardPoints
    };

    const result = await Service.paymentByRewardPoints(dataToSend);

    if (result === 401) {
      res
        .status(401)
        .json({status:"ERROR",code:401, message: "Something went wrong. Please try again later" });
    } else if (result === 12) {
      res.status(422).json({status:"ERROR",code:403,
        message: "Entered rewardPoints is Too High.Please enter the correct rewardpoints",
      });
    } else if (result === 21) {
      res.status(402).json({
         status:"ERROR",code:402,message: "Dear user you don't have enough reward points" });
    } else if (result === 13) {
      res.status(421).json({status:"ERROR",code:402,
        message: "Entered rewardPoints is Too low.Please enter the correct rewardPoints",
      });
    } else if (result === 19) {
      res.status(405).json({status:"ERROR",code:405,
        message:
          "Dear user you have no reward points.Purchase some products to earn reward points",
      });
    } else if (result === 17) {
      res.status(402).json({ status:"ERROR",code:403,message: "Dear user you don't have enough reward points" });
    } else if (result === 404) {
      res.status(404).json({status:"ERROR",code:404, message: "User doesnot exists" });
    } else if (result === 403) {
      res.status(403).json({status:"ERROR",code:403,
        message: "Some fields are missing.Please enter the details correctly",
      });
    } else if (result == 200) {
      res.status(200).json({status:"OK",code:200, message: "Purchase made successfully using rewardPoints" });
    } else {
      res.status(500).json({status:"ERROR",code:500, message: "Internal server error" });
    }
  } catch (error) {
    console.log("INside Controller ", error);
    res.status(501).json({status:"ERROR",code:501, message: "Internal server error" });
  }
};
//
exports.checkRewardPoints = async (req, res) => {
  try {
    const { url } = req;

    let userId = url.split("/").pop();
    userId = Number(userId);
    const result = await Service.checkRewardPoints({ userId });
    if (result.length > 0) {
      res.status(200).json({status:"OK",code:200,
        message: "here is reward points Balance",
        rewardPoints: result[0].pointsEarned,
      });
    } else if (result === 12) {
      res.status(403).json({status:"ERROR",code:403, message: "Some fields are missing" });
    } else if (result === 13) {
      res.status(405).json({status:"ERROR",code:405, message: "Problem retrieving reward points" });
    } else if (result === 15) {
      res.status(402).json({status:"ERROR",code:402, message: "Dear user make some purchases first" });
    } else if (result === 404) {
      res.status(404).json({status:"ERROR",code:404, message: "User does not exists" });
    } else if (result === 403) {
      res.status(403).json({status:"ERROR",code:403, message: "Some fields are missing" });
    } else {
      res.status(500).json({status:"ERROR",code:200, message: "Internal server error" });
    }
  } catch (error) {
    console.log("Inside Controller checkReward Points", error);
    res.status(501).json({status:"ERROR",code:501, message: "Internal server error" });
  }
};
