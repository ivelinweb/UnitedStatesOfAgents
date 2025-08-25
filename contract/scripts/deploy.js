const hre = require("hardhat");
const NetworkStateModule = require("../ignition/modules/NetworkState.js");
const USATokenModule = require("../ignition/modules/USAToken.js");

async function main() {
    // 1) Deploy USA Token on Sei EVM Testnet (Atlantic-2)
    const { token } = await hre.ignition.deploy(USATokenModule);
    const tokenAddress = await token.getAddress();
    console.log(`USA Token deployed: ${tokenAddress}`);

    // 2) Deploy NetworkState with the freshly deployed USA token address
    const { networkState } = await hre.ignition.deploy(NetworkStateModule, {
        parameters: { NetworkStateModule: { contractAddress: tokenAddress } },
    });

    const networkStateAddress = await networkState.getAddress();
    console.log(`Network State Contract deployed: ${networkStateAddress}`);

    // Helpful summary for updating the frontend
    console.log('\n==== Deployment Summary (Sei EVM Testnet) ====');
    console.log(`USA Token:       ${tokenAddress}`);
    console.log(`NetworkState V2: ${networkStateAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
      console.error(error);
      process.exit(1);
  });


// Deployment:
// npx hardhat run scripts/deploy.js --network seiTestnet

// Contract Verify:
// npx hardhat verify --network seiTestnet <deployed_networkstate_address> 0x2EF308295579A58E1B95cD045B7af2f9ec7931f8
// Explorer: https://seitrace.com/?chain=atlantic-2

// Deployments:
// USA Token deployed: 0x2EF308295579A58E1B95cD045B7af2f9ec7931f8

// NetworkStateV2: 0x04A951420393160617BfBF0017464E256d4C4468
// Sei Explorer (after deployment): https://seitrace.com/?chain=atlantic-2

// NetworkStateV1 (Old): 0xCEa14b51d4E2811b7799fF29A6B6b532f5B27A87
// Previous network: Base Sepolia