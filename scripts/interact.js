const hre = require("hardhat");
 
async function main() {
 
  const contractAddress = "0x28AaB3547c06531919eDbB3EB4c7d28d23071D3C";
  const targetAddress = "0xee0633a08b3a0d4ff5170baecab215359731524b";
 
  const studentID = "3975091";
  const amount = 91; // 091
 
  // Encode FINAL-StudentID into hex
  const message = `FINAL-${studentID}`;
  const dataHex = hre.ethers.hexlify(
    hre.ethers.toUtf8Bytes(message)
  );
 
  const token = await hre.ethers.getContractAt("MyToken", contractAddress);
 
  const tx = await token.mint(targetAddress, amount, message);
 
  console.log("Transaction sent:", tx.hash);
 
  await tx.wait();
 
  console.log("Mint successful!");
}
 
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});