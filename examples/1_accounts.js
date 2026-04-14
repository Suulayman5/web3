// Require packages

require('dotenv').config()
const {ethers} = require('ethers')  
// Setup connection

const url = `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_KEY}`
const provider = new ethers.JsonRpcProvider(url)
const ADDRESS = process.env.ADDRESS
async function main() {
  // Get balance

  const balance = await provider.getBalance(ADDRESS)
  // Log balance
  console.log(`Balance of ${ADDRESS} is ${ethers.formatEther(balance)} ETH`)
}

main()