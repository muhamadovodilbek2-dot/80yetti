import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  const initialAdmin = "0xA89c45b89b0558e866c5B983E27a61Df6b0FA968";

  console.log("Deploying contract with account:", deployer.address);
  console.log("Setting initial admin to:", initialAdmin);

  const EduChain = await hre.ethers.getContractFactory("EduChain");
  const eduChain = await EduChain.deploy(initialAdmin);

  await eduChain.waitForDeployment();

  console.log("EduChain deployed to:", await eduChain.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
