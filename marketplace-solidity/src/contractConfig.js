// Впиши сюда адрес задеплоенного контракта (Sepolia, Polygon, локальный Hardhat и т.д.)
export const CONTRACT_ADDRESS = "0xbE0400178C73C8f59476cEFFfE061d4742b23E99";

// ABI сгенерирован вручную под контракты/Marketplace.sol — в реальном проекте
// его лучше брать из артефакта компиляции (Hardhat/Foundry кладут его в
// artifacts/**/Marketplace.json), чтобы ABI никогда не рассинхронился с кодом.
export const CONTRACT_ABI = [
  "function listItem(string name, uint256 price) returns (uint256)",
  "function buyItem(uint256 id) payable",
  "function getItem(uint256 id) view returns (tuple(uint256 id, address seller, string name, uint256 price, bool sold, bool exists))",
  "function getMyPurchases() view returns (uint256[])",
  "function getMyListings() view returns (uint256[])",
  "event ItemListed(uint256 indexed id, address indexed seller, string name, uint256 price)",
  "event ItemPurchased(uint256 indexed id, address indexed buyer, address indexed seller, uint256 price)",
];
