import { getGoldPrice } from "../utils/get-gold-price.js"

export const currentPrice = {
  price: 0
}

export function handleLiveStream(res) {
  res.statusCode = 200
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "no-cache");

  setInterval(() => {
    const price = getGoldPrice();
    currentPrice.price = price

    res.write(
      `data: ${JSON.stringify({ message: "price-updated", price})}\n\n`
    )
  }, 3000)
}