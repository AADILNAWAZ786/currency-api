# 💱 Currency Exchange API

A Node.js + Express backend for fetching USD exchange quotes for Argentina (ARS) and Brazil (BRL), computing averages and slippage, with PostgreSQL persistence.

---

## 🚀 Features
- Fetches USD quotes from **3 public sources per country**
- Returns:
  - `/quotes`: live quotes from all sources
  - `/average`: average buy/sell
  - `/slippage`: deviation % vs average
- Keeps data **fresh within 60 seconds**
- Stores in PostgreSQL
- Ready to deploy (Render / Railway / Heroku)

---

## 🧰 Tech Stack
- Node.js + Express
- PostgreSQL (via `pg`)
- Axios + Cheerio (scraping)
- dotenv (config)
- TTL cache (in-memory)

---

## 🧪 API Endpoints
| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET | `/quotes?currency=ARS|BRL` | Get quotes from 3 sources |
| GET | `/average?currency=ARS|BRL` | Compute averages |
| GET | `/slippage?currency=ARS|BRL` | Compute % difference per source |
| GET | `/health` | Server status |

---

## 🏗️ Setup Instructions

### 1️⃣ Install Requirements
- Node.js ≥ 18
- PostgreSQL ≥ 14

### 2️⃣ Clone & Install
```bash
git clone https://github.com/<your-username>/currency-api.git
cd currency-api
npm install
