import http from "node:http"
import fs from "node:fs/promises"
import path from "node:path"
import { serveStatic } from "./utils/serve-static.js"
import { sendResponse } from "./utils/send-response.js"
import { getContentType } from "./utils/get-content-type.js"
import { handleLiveStream } from "./handlers/handle-live-stream.js"
import { handleInvest } from "./handlers/handle-invest.js"

const PORT = 8000
const __dirname = import.meta.dirname

const server = http.createServer(async (req, res) => {
  if (!req.url.startsWith("/api")) {
    await serveStatic(req, res, __dirname)
  } else if (req.url === "/api/gold-prices/live") {
    handleLiveStream(res)    
  } else if (req.url === "/api/invest") {
    if (req.method === "POST") {
      await handleInvest(req, res, __dirname)
    } else {
      sendResponse(res, 400, getContentType(), "<p>Bad Request</p>")
    }
  } else {
    const content = await fs.readFile(path.join(__dirname, "public", "404.html"))
    sendResponse(res, 404, getContentType(), content)
  }
})

server.listen(PORT, () => console.log(`Listening to port: ${PORT}`))