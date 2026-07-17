// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Marketplace {
    struct Item {
        uint256 id;
        address payable seller;
        string name;
        uint256 price;
        bool sold;
        bool exists;
    }

    uint256 public itemCount;
    mapping(uint256 => Item) public items;

    mapping(address => uint256[]) private purchasesByBuyer;
    mapping(address => uint256[]) private listingsBySeller;

    event ItemListed(uint256 indexed id, address indexed seller, string name, uint256 price);
    event ItemPurchased(uint256 indexed id, address indexed buyer, address indexed seller, uint256 price);

    bool private locked;
    modifier nonReentrant() {
        require(!locked, "Reentrancy blocked");
        locked = true;
        _;
        locked = false;
    }

    function listItem(string calldata name, uint256 price) external returns (uint256) {
        require(price > 0, "Price must be > 0");
        require(bytes(name).length > 0, "Name required");

        itemCount++;
        items[itemCount] = Item({
            id: itemCount,
            seller: payable(msg.sender),
            name: name,
            price: price,
            sold: false,
            exists: true
        });
        listingsBySeller[msg.sender].push(itemCount);

        emit ItemListed(itemCount, msg.sender, name, price);
        return itemCount;
    }

    function buyItem(uint256 id) external payable nonReentrant {
        Item storage item = items[id];
        require(item.exists, "Item does not exist");
        require(!item.sold, "Already sold");
        //require(msg.sender != item.seller, "Seller cannot buy own item");
        require(msg.value == item.price, "Send exact price in wei");

        item.sold = true;
        purchasesByBuyer[msg.sender].push(id);

        (bool success, ) = item.seller.call{value: msg.value}("");
        require(success, "Transfer to seller failed");

        emit ItemPurchased(id, msg.sender, item.seller, item.price);
    }

    function getItem(uint256 id) external view returns (Item memory) {
        return items[id];
    }

    function getMyPurchases() external view returns (uint256[] memory) {
        return purchasesByBuyer[msg.sender];
    }

    function getMyListings() external view returns (uint256[] memory) {
        return listingsBySeller[msg.sender];
    }
}
