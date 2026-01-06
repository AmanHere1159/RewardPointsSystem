const DB = require("../DatabasePool/transactionPool");
exports.addRewardPoints = async (userId, amount) => {
  try {
    const pointsQuery = `
  SELECT pointsEarned
  FROM rewardpoints
  WHERE userId = ?
  ORDER BY rewardId DESC
  LIMIT 1
`;
    const [currentEarnedPoints] = await DB.query(pointsQuery, [userId]);
    // if the user have any previous reward points transactions
    if (currentEarnedPoints.length > 0) {
      // amount of reward points logic
      const points = amount * 0.25 + currentEarnedPoints[0].pointsEarned;
      const query = `INSERT INTO rewardpoints (userId,pointsEarned) VALUES(?,?)`;
      const values = [userId, points];
      const [result] = await DB.query(query, values);
      if (result.affectedRows > 0) {
        return 200; //successfully made transaction in rewardpoints table
      }
      return 401; //something went wrong in transaction
    } else if (currentEarnedPoints.length == 0) {
      const insertQuery = `INSERT INTO rewardpoints (userId,pointsEarned,pointsRedeemed) VALUES(?,?,?)`;
      const pointsEarned = amount * 0.25;
      const [insertResult] = await DB.query(insertQuery, [
        userId,
        pointsEarned,
        0,
      ]);
      if (insertResult.affectedRows > 0) {
        return 200; // reward points added for new user
      }
      return 401;
    }
  } catch (error) {
    console.log("Inside Functions/addRewardPoints ", error);
    return 500;
  }
};
exports.deductedRewardPoint = async (
  userId,
  RewardPoints,
  buyForRewardPoints
) => {
  try {
    // when enterd amount and rewardPoints for product are equal
    if (RewardPoints == buyForRewardPoints) {
      const readRewardPoints = `SELECT pointsEarned,pointsRedeemed FROM rewardpoints 
    WHERE userId=?   ORDER BY rewardId DESC LIMIT 1`;
      const [readSingleUserReward] = await DB.query(readRewardPoints, [userId]);
      // if the user aleady have transaction in rewardpoints table
      if (readSingleUserReward.length > 0) {
        let pointsEarned = readSingleUserReward[0].pointsEarned;
        // rewardpoints user have and reward points to spend
        if (pointsEarned > RewardPoints || pointsEarned == RewardPoints) {
          pointsEarned = pointsEarned - RewardPoints;
          const pointsRedeemed =
            readSingleUserReward[0].pointsRedeemed + RewardPoints;

          const query = `INSERT INTO rewardpoints  (userId,pointsEarned,pointsRedeemed) VALUES(?,?,?)`;
          const values = [userId, pointsEarned, pointsRedeemed];
          const [result] = await DB.query(query, values);
          if (result.affectedRows > 0) {
            return 200; // successfully changes made in pointsEarned and pointsRedeemed
          }
        }
         else if (pointsEarned === 0) {
          return 17; //not enough rewardPoints
        }
          else if (pointsEarned < RewardPoints) {
          return 21; //not enough rewardPoints
        }

        return 401; //something went wrong in making changes in pointsEarned and pointsRedeemed
      } else if (readSingleUserReward.length == 0) {
        return 19; //if user have no reward points earned before
      }
    }
    // when enterd amount of reward points is greater than rewardPoints for product
    else if (RewardPoints > buyForRewardPoints) {
      return 12;
    }
    // when enterd amount of reward points is lower than rewardPoints for product
    else if (RewardPoints < buyForRewardPoints) {
      return 13;
    }
  } catch (error) {
    console.log("Inside rewardFunctions in deductedRewardPoints", error);
    return 500;
  }
};
// function to return reward points of a userId
exports.readRewardPoints = async (userId) => {
  try {
    const readQuery = `SELECT * FROM userinfo Where userId=?`;
    const [readUser] = await DB.query(readQuery, [userId]);
    if(readUser.length>0){
    const query = `SELECT pointsEarned FROM rewardpoints WHERE userId=?  ORDER BY rewardId DESC LIMIT 1`;
    const [result] = await DB.query(query, [userId]);
    if (result.length > 0) {
      return result;
    }
    else if(result.length==0){
      return 15;
    }
    return 13; //error return the reward Points
    }
    else{
      return 404;//userId doesn' exists
    }

  } catch (error) {
    console.log("Inside Functions/readRewardPoints ", error);
    return 500;
  }
};

