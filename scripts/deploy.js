const hre = require("hardhat");
 
async function main() {
  // Get contract factory
  const Token = await hre.ethers.getContractFactory("MyToken");
 
  // Deploy contract
  const token = await Token.deploy();
 
  await token.waitForDeployment();
 
  // Get deployed address
  const address = await token.getAddress();
 
  console.log("Contract deployed to:", address);
}
 
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});