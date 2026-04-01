const express = require("express");
const {
  makeTransaction,
  readAllTransaction,
  payment,
  paymentByRewardPoints,
  checkRewardPoints,
  paymentByMoney,
} = require("../Controller/transactionController");
const router = express.Router();


/**
 * @swagger
 * /Transactions:
 *   post:
 *     summary: Create a user Transaction
 *     description: Add a new user to the system.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *                 example: 1
 *               transactionAmount:
 *                 type: decimal
 *                 example: 100
 *               transactionType:
 *                 type: string
 *                 example: "Paytm"
 *               balanceBefore:
 *                 type: decimal
 *                 example: 100.00
 *               balanceAfter:
 *                 type: decimal
 *                 example: 100.00
 *               description:
 *                 type: string
 *                 example: "Gaming PC"
 *     responses:
 *       400:
 *         description: Unauthorized request.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Please enter a valid datatype"
 *       201:
 *         description: Creates a transaction on provided data.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK."
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Transaction made successfully."
 *       403:
 *         description: Bad request. Fields not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 403
 *                 message:
 *                   type: string
 *                   example: "Some fields are missing"
 *       401:
 *         description: Unauthorized request.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 401
 *                 message:
 *                   type: string
 *                   example: "Something went wrong .Please try again later"
 *       404:
 *         description: userId does not exist.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "User does not exists"
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 *       501:
 *         description: Not implemented.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 501
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */

router.post("/Transactions", makeTransaction);

/**
 * @swagger
 * /Transactions:
 *   get:
 *     summary: Read all transacryions
 *     description: View the transaction Database table.
 *     responses:
 *       200:
 *         description: A list of transactions successfully retrieved.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK."
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Here are all transactions."
 *                 Data:
 *                   type: string
 *                   example: {JSON}
 *       403:
 *         description: Bad request. Fields not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 403
 *                 message:
 *                   type: string
 *                   example: "Some fields are missing"
 *       401:
 *         description: Unauthorized request.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 401
 *                 message:
 *                   type: string
 *                   example: "Something went wrong .Please try again later"
 *       404:
 *         description: userId does not exist.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "User does not exists"
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 *       501:
 *         description: Not implemented.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 501
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */

router.get("/Transactions", readAllTransaction);

/**
 * @swagger
 * /Transactions/{amount}:
 *   post:
 *     summary: Purchase product using the money.
 *     description: Make a transaction, deduct `bankBalance` from the user's account, and add 25% reward points of the amount spent by the user.
 *     parameters:
 *       - name: amount
 *         in: path
 *         required: true
 *         schema:
 *           type: number
 *           format: float
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rewardpoints:
 *                 $ref: '#/components/schemas/rewardpoints'
 *               transactions:
 *                 $ref: '#/components/schemas/transactions'
 *               userinfo:
 *                 $ref: '#/components/schemas/userinfo'
 *     responses:
 *       400:
 *         description: Bad request. Fields not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Please enter a valid data"
 *       200:
 *         description: Purchase made successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK."
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Purchase made successfully"
 *       403:
 *         description: Bad request. Fields not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 403
 *                 message:
 *                   type: string
 *                   example: "Some fields are missing"
 *       401:
 *         description: Unauthorized request.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 401
 *                 message:
 *                   type: string
 *                   example: "Something went wrong .Please try again later"
 *       422:
 *         description: The request was well-formed,but the amount provided exceeds the allowed limit.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 422
 *                 message:
 *                   type: string
 *                   example: "Entered Quantity is Too High.Please enter the correct amount"
 *       421:
 *         description: The request was well-formed,but the amount provided is low.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 421
 *                 message:
 *                   type: string
 *                   example: "Entered Quantity is low High.Please enter the correct amount"
 *       404:
 *         description: userId does not exist.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "User does not exists"
 *       500:
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 *       501:
 *         description: Not implemented.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR."
 *                 code:
 *                   type: integer
 *                   example: 501
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */

router.post("/Transactions/:amount", paymentByMoney);

/**
 * @swagger
 * /Rewards/{points}:
 *   post:
 *     summary: Purchase product using reward points
 *     description: Make a purchase using reward points collected by the user.
 *     parameters:
 *       - name: points
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: Number of reward points to be used for purchase
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rewardpoints:
 *                 $ref: '#/components/schemas/rewardpoints'
 *     responses:
 *       200:
 *         description: Purchase made successfully using reward points
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Purchase made successfully using reward points"
 *
 *       400:
 *         description: Bad request due to invalid input
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Please enter valid data"
 *
 *       401:
 *         description: Unauthorized request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 401
 *                 message:
 *                   type: string
 *                   example: "Something went wrong. Please try again laterSomething went wrong. Please try again later"
 *
 *       402:
 *         description: Not enough reward points
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 402
 *                 message:
 *                   type: string
 *                   example: "Dear user you don't have enough reward points"
 *
 *       403:
 *         description: Some Fields are missing
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 403
 *                 message:
 *                   type: string
 *                   example: "Some fields are missing.Please enter the details correctly"
 * 
 *       404:
 *         description: User does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "User does not exist"
 *
 *       422:
 *         description: Reward points exceed allowed limit
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 422
 *                 message:
 *                   type: string
 *                   example: "Entered rewardPoints is Too High.Please enter the correct rewardpoints"
 * 
 *       421:
 *         description: Enterd Reward Points are low.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 422
 *                 message:
 *                   type: string
 *                   example: "Entered rewardPoints is Too low.Please enter the correct rewardpoints"
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 *       501:
 *         description: Not implemented
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 501
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */

router.post("/Rewards/:points", paymentByRewardPoints);

/**
 * @swagger
 * /Rewards/{userId}:
 *   get:
 *     summary: Retrieve reward points of a user
 *     description: Fetch the total reward points of a user using userId
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: Unique ID of the user
 *     responses:
 *       200:
 *         description: Reward points retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Here is your rewardPoints Blanace"
 *                 rewardPoints:
 *                   type: number
 *                   example: "200"
 *
 *       400:
 *         description: Bad request due to invalid input
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: "Invalid userId"
 *
 *       401:
 *         description: Unauthorized request
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 401
 *                 message:
 *                   type: string
 *                   example: "Unauthorized request"
 *
 *       402:
 *         description: Make some Purchases first
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 402
 *                 message:
 *                   type: string
 *                   example: "Dear user make some purchases first"
 * 
 *       403:
 *         description: User does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 403
 *                 message:
 *                   type: string
 *                   example: "Some fields are missing"
 * 
 *       405:
 *         description: User does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 405
 *                 message:
 *                   type: string
 *                   example: "Problem retrieving reward points" 
 * 
 *       404:
 *         description: User does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: "User does not exist"
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 *       501:
 *         description: Not implemented
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "ERROR"
 *                 code:
 *                   type: integer
 *                   example: 501
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */


router.get("/Rewards/:points", checkRewardPoints);

/**
 * @swagger
 * /hello:
 *   get:
 *     summary: Hello user
 *     description: A simple greeting endpoint that returns "Hello user".
 *     responses:
 *       200:
 *         description: Greeting message returned successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "OK"
 *                 code:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Hello user"
 */

router.get("/hello", (req, res) => {
  res.status(200).json({
    status: "OK",
    code: 200,
    message: "Hello user",
  });
});

module.exports = router;
