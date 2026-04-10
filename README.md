<div align="center">
  <img src="src/assets/landing.png" alt="NoticeBoard Landing Page" width="800"/>

  # Decentralized Public Notice Board
  
  *A sleek, on-chain bulletin board powered by the **Stellar Soroban Network**.*

  [![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](#)
  [![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)](#)
  [![Stellar](https://img.shields.io/badge/stellar-000000.svg?style=for-the-badge&logo=stellar&logoColor=white)](#)
  [![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](#)
</div>

<br />

Welcome to the **Public Notice Board**. This fullstack Web3 application serves as an interactive hub for decentralized broadcasting, allowing anyone with a Freighter wallet to pin, edit, query, and post censorship-resistant announcements directly onto the Soroban smart contract network.

---

## 🌟 Key Features

- **Fullstack Integration:** Runs a fast, concurrent Node.js/Express backend API alongside a blazing-fast React/Vite frontend.
- **Wallet Authentication:** Built-in seamless connection utilizing the `@stellar/freighter-api` to securely sign transactions.
- **Fully On-Chain:** Post, edit, query, and list messages mapped natively onto Soroban smart contracts.
- **Premium User Interface:** Utilizes a custom-built, modern glassmorphism aesthetic tailored with vibrant gradients and dynamic pure-CSS micro-animations.

## 📸 Overview

The application is structured into two primary experiences:

1. **The Gateway (Landing Page):** A visually commanding entry point introducing the platform capabilities and running real-time status checks on the backend API.
2. **The Dashboard (Notice Board):** The interactive workspace where users manage their on-chain interactions.

<div align="center">
  <h3>Notice Board Application</h3>
  <img src="src/assets/app.png" alt="Notice Board App" width="800"/>
  
  <br/><br/>
  
  <h3>Transaction Hash Details</h3>
  <img src="src/assets/hash.png" alt="Transaction Hash" width="800"/>
</div>

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v18+ recommended)
- [Freighter Wallet](https://www.freighter.app/) extension installed in your browser.
- Funding on the **Stellar Testnet**.

### Installation

1. Copy or clone this repository into your local machine and switch to the project directory:
   ```bash
   cd my-vite-app
   ```

2. Install the necessary dependencies (we recommend using the legacy peer deps flag due to React/Vite version mismatches, but standard `npm install` gracefully resolves this in most environments):
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Boot the Fullstack Application!**
   Instead of just running the Vite frontend, use our custom start script to boot both the Frontend and the Backend seamlessly.
   ```bash
   npm run dev:full
   ```

4. Head over to **http://localhost:5173** and click **Launch Dapp**.

## 💻 Tech Stack

- **Frontend Environment**: [Vite](https://vitejs.dev/) + [React 18](https://reactjs.org/)
- **Routing**: `react-router-dom` for client-side navigation.
- **Web3 Integration**: `@stellar/stellar-sdk` and `@stellar/freighter-api`
- **Backend / Proxy**: [Express.js](https://expressjs.com/) to process potential off-chain metadata, caching, or custom API functionality. 

## ⚠️ Important Usage Notes

- **Unique Notice IDs:** When creating a new Notice, the `ID` must be absolutely unique across the blockchain. If you encounter a `Bad union switch: 4` or `HostError: Error(Contract, #4)` when simulating the transaction, it means the ID you provided has *already been taken*! Try an ID that contains your initials (e.g. `joes_notice99`).
- **Network Setting:** Make sure your Freighter wallet is explicitly set to the **Testnet**.

---

*Designed and engineered natively for the Stellar Soroban ecosystem.*
