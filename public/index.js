const eventSource = new EventSource("/api/gold-prices/live")


const priceDisplay = document.querySelector("#price-display")

const connectionStatus = document.querySelector("#connection-status")

eventSource.onmessage = event => {
  const data = JSON.parse(event.data)
  const price = data.price

  priceDisplay.textContent = price
}

eventSource.onerror = () => {
  console.log("Connection failed...")
  connectionStatus.textContent = "Disconnected 🔴"
}

eventSource.onopen = () => {
  connectionStatus.textContent = "Live prices 🟢"
}

const investButton = document.querySelector("#invest-btn")
const investAmount = document.querySelector("#investment-amount")
const investSummary = document.querySelector("dialog")
const investSummaryCloseBtn = document.querySelector("#close-summary")

investButton.addEventListener("click", (event) => {
  event.preventDefault()

  const investedAmount = investAmount.value
  if (!investedAmount || !Number(investedAmount)) return;

  fetch("/api/invest", {
    headers: {
      "Content-Type": "application/json"
    },
    method: "POST",
    body: JSON.stringify({ investedAmount })
  })
  .then(res => res.json())
  .then(data => { renderDialog(data); investAmount.value = ""})

})

investSummaryCloseBtn.addEventListener("click", () => {
  investSummary.close()
})

function renderDialog({ investedAmount, amountBought }) {
  document.querySelector("#amount-bought").textContent = amountBought
  document.querySelector("#invested-amount").textContent = investedAmount

  investSummary.showModal()
}