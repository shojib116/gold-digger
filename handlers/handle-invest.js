import { sendResponse } from "../utils/send-response.js"
import { currentPrice } from "./handle-live-stream.js"
import fs from "node:fs/promises"
import path from "node:path"

export async function handleInvest(req, res, basePath) {
  let body = ""

  for await (const chunk of req) {
    body += chunk
  }

  try {
    const investObj = JSON.parse(body)

    const investmentSummary = {
      investedAmount: investObj.investedAmount,
      amountBought: (investObj.investedAmount / currentPrice.price).toFixed(2)
    }

    const timeStamp = new Date()
    const log = `${timeStamp.toISOString()}, amount paid: ${investmentSummary.investedAmount}, price per ounce: ${currentPrice.price}, gold sold: ${investmentSummary.amountBought}\n`

    const filePath = path.join(basePath, "data", "log.txt")

    try {
      await fs.appendFile(filePath, log, "utf-8")
      console.log("Log entry saved.")
    } catch (err) {
      console.error("Failed to write log:", err)
      sendResponse(res, 500, "text/html", "<p>Server error: 500</p>")
    }

    sendResponse(res, 201, "application/json", JSON.stringify(investmentSummary))
  } catch (err) {
    console.log("Ivalid JSON", err)
  }
}