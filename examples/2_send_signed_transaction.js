require("dotenv").config()
const { ethers } = require("ethers")

// Import private key helper
const { promptForKey } = require("../helpers/prompt.js")

// Setup connection
const url = process.env.TENDERLY_URL
const provider = new ethers.JsonRpcProvider(url)
const RECIEVER = '0x970474961EF78B548CC3E2272e523D38df6a7F80'
async function main() {
  const privateKey = await promptForKey()

  // Setup wallet
  const wallet = new ethers.Wallet(privateKey, provider)
  // Get balances
  const senderBalanceBefore = await provider.getBalance(wallet.address)
  const getRecieverBalanceBefore = await provider.getBalance(RECIEVER)
  // Log balances
  console.log('the wallet adress=======>>>>>>>>>', ethers.formatEther(senderBalanceBefore))
  console.log('the reciever adress=======>>>>>>>>>', ethers.formatEther(getRecieverBalanceBefore))
  // Create transaction
  const transaction = await wallet.sendTransaction({
    to: RECIEVER,
    value: ethers.parseEther("0.1994", 18)
  })
  // Wait transaction
await transaction.wait()
console.log('Transaction successful with hash:', transaction)
  // Get balances
  const senderBalanceAfter = await provider.getBalance(wallet.address)
  const getRecieverBalanceAfter = await provider.getBalance(RECIEVER)
  // Log balances
  console.log('the wallet adress=======>>>>>>>>>', ethers.formatEther(senderBalanceAfter))
  console.log('the reciever adress=======>>>>>>>>>', ethers.formatEther(getRecieverBalanceAfter))
}

main()