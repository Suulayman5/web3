require("dotenv").config()
const { ethers } = require("ethers")

// Setup connection
const URL = `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_KEY}`
const provider = new ethers.JsonRpcProvider(URL)

// Define "Application Binary Interface"
const ERC20_ABI = [ 
  "function name() view returns (string)",
  "function balanceOf(address _owner) public view returns (uint256 balance)",
"  function name() public view returns (string)",
"function symbol() public view returns (string)",
"function decimals() public view returns (uint8)",
"function totalSupply() public view returns (uint256)",
"function balanceOf(address _owner) public view returns (uint256 balance)",
"function transfer(address _to, uint256 _value) public returns (bool success)",
"function transferFrom(address _from, address _to, uint256 _value) public returns (bool success)",
"function approve(address _spender, uint256 _value) public returns (bool success)",
"function allowance(address _owner, address _spender) public view returns (uint256 remaining)",

]
// Setup contract
const ERC20_ADDRESS = "0xB8c77482e45F1F44dE1745F52C74426C631bDD52"
const contract = new ethers.Contract(ERC20_ADDRESS, ERC20_ABI, provider)

async function main() {
  // Get contract state
const name  = await contract.name()
const symbol  = await contract.symbol()
const decimals  = await contract.decimals()
const totalSupply  = await contract.totalSupply()

  // Log contract state

console.log(`reading from ====>>>>>> ${ERC20_ADDRESS}`)
console.log(`Name=======>>>>>> ${name}`)
console.log(`symbol=======>>>>>> ${symbol}`)
console.log(`decimal=======>>>>>> ${decimals}`)
console.log(`totalSupply=======>>>>>> ${totalSupply}`)
  // Get ERC20 balance
const balance = await contract.balanceOf(ERC20_ADDRESS)

  // Log ERC20 balance
  console.log(`balance    =======>>>>>> ${balance}`)

}

main()