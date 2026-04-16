# 🎓 EduChain: Blockchain asosidagi Diplom va Sertifikatlar Tizimi

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Smart Contract](https://img.shields.io/badge/Smart%20Contract-Solidity-blue.svg)](https://soliditylang.org/)

**EduChain** — bu ta'lim muassasalari uchun mo'ljallangan, diplom va sertifikatlarni blockchain tarmog'ida (Polygon Amoy) xavfsiz yaratish, saqlash va ularning haqiqiyligini dunyo miqyosida bir lahzada tekshirish imkonini beruvchi professional DApp (Decentralized Application).

---

## 📑 Mundarija
- [Xususiyatlari](#-xususiyatlari)
- [Texnologik Stek](#-texnologik-stek)
- [Arxitektura](#-arxitektura)
- [O'rnatish](#-ornatish)
- [Foydalanish](#-foydalanish)
- [Deploy](#-deploy)
- [Muallif](#-muallif)

---

## 🚀 Xususiyatlari

### 1. 🛡️ Immutable Haqiqiylik
Blockchain texnologiyasi orqali har bir diplom ERC-721 (NFT) standarti asosida muhrlanadi. Bu ma'lumotlarni o'zgartirish, soxtalashtirish yoki o'chirish imkonini nolga tushiradi.

### 2. 🌍 Instant Verification
Ish beruvchilar va uchinchi shaxslar diplomning haqiqiyligini dunyoning istalgan nuqtasidan, maxsus ID yoki havola orqali 2 soniya ichida tekshira oladilar.

### 3. 📦 Decentralized Storage (IPFS)
Talabalar ma'lumotlari va sertifikat metadata-lari IPFS (InterPlanetary File System) tarmog'ida markazsiz holda saqlanadi, bu esa markaziy serverlarga bo'lgan bog'liqlikni yo'qotadi.

### 4. 💼 Rollarga Asoslangan Boshqaruv
- **Admin**: Universitetlarni tasdiqlash va tizimga qo'shish huquqi.
- **Institution**: Tasdiqlangan universitetlar talabalarga sertifikat bera oladi.
- **Student**: O'z yutuqlarini Web3 hamyon orqali boshqaradi va share qiladi.

### 5. ✨ Premium UI/UX
Zamonaviy **Glassmorphism** dizayn, interaktiv animatsiyalar va qulay interfeys (Next.js 15+).

---

## 🛠 Texnologik Stek

- **Frontend**: `Next.js`, `TypeScript`, `Vanilla CSS`
- **Web3 Integratsiya**: `Wagmi`, `Viem`, `Ethers.js`
- **Smart Kontrakt**: `Solidity`, `Hardhat`
- **Blockchain Tarmoq**: `Polygon Amoy Testnet`
- **IPFS Saqlash**: `Pinata` / `Infura`

---

## 🏛 Arxitektura

```mermaid
graph TD
    A[Universitet] -->|Issue Certificate| B[Smart Contract]
    B -->|Mint NFT| C[Blockchain - Polygon]
    B -->|Save Data| D[IPFS]
    E[Ish Beruvchi] -->|Verify ID| B
    B -->|Verify Signature| E
```

---

## 📦 O'rnatish

1. Loyihani klon qiling:
   ```bash
   git clone https://github.com/muhamadovodilbek2-dot/80yetti.git
   cd 80yetti
   ```

2. Dependency-larni o'rnating:
   ```bash
   npm install
   ```

3. Muhit o'zgaruvchilarini sozlang:
   `.env` faylini yarating va quyidagilarni qo'shing:
   ```env
   AMOY_RPC_URL=https://rpc-amoy.polygon.technology
   PRIVATE_KEY=Sizning_Hamyon_Maxfiy_Kaliti
   POLYGONSCAN_API_KEY=Sizning_Etherscan_API_Key
   ```

---

## 💻 Foydalanish

- **Lokal ishga tushirish**: `npm run dev`
- **Kontraktni kompilyatsiya qilish**: `npx hardhat compile`
- **Kontraktni deploy qilish**: `npx hardhat run scripts/deploy.js --network amoy`

---

## 🌐 Deploy (Vercel)

Ushbu loyiha Vercel platformasi uchun optimallashtirilgan.
1. GitHub reponi Vercel-ga ulang.
2. Environment Variables bo'limiga `.env` dagi o'zgaruvchilarni qo'shing.
3. "Deploy" tugmasini bosing!

---

## ✍️ Muallif

**Odilbek**
- **GitHub**: [@muhamadovodilbek2-dot](https://github.com/muhamadovodilbek2-dot)
- **Email**: muhamadovodilbek2@gmail.com
- **Hamyon**: `0x7b6AAE8F15b2C6b6d4F5b1Aa1970639e37b4Bd8A`

---
> [!IMPORTANT]
> Ushbu loyiha ochiq manbali va ta'lim maqsadlarida yaratilgan. Har qanday tijoriy foydalanishdan oldin audit qilish tavsiya etiladi.
