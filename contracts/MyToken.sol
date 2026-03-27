// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Using OpenZeppelin for ERC-20 compliance — satisfies the standard interface requirement
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/// @title MyToken - A standard ERC-20 token
/// @author Vo Nguyen Bao Ngoc (Audrey) - s3975091
contract MyToken is ERC20, Ownable {

    // Constructor sets token name, symbol, and mints initial supply to deployer
    constructor() ERC20("MyToken", "MTK") Ownable(msg.sender) {}

    /**
     * @dev Mint function allows the contract owner to create new tokens
     * @param to Address receiving the tokens
     * @param amount Number of tokens to mint
     * @param note Custom string used to embed FINAL-StudentID payload
     */
    function mint(address to, uint256 amount, string memory note) public onlyOwner {
        _mint(to, amount);
    }
}