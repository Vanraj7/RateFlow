# 💱 RateFlow – Live USD Exchange Tracker

**RateFlow** is a Node.js-based backend + minimal frontend project that fetches and displays real-time USD currency exchange rates for **ARS (Argentine Peso)** and **BRL (Brazilian Real)** from multiple sources.

---

## 🚀 Features

- 🌎 Real-time currency rates for **USD → ARS** and **USD → BRL**
- ⚙️ REST API with endpoints for quotes, averages, and slippage
- 💾 60-second caching for efficiency
- 🧮 Automatic average and slippage calculation
- 🖥️ Simple frontend dashboard with auto-refresh every minute
- 📡 Built with **Node.js**, **Express**, and **Vanilla JavaScript**

---

## 🧩 Tech Stack

- **Backend:** Node.js + Express  
- **Frontend:** HTML, CSS, JS (No framework)  
- **Database:** SQLite (local caching)  
- **Deployment:** Render / Railway / Vercel  

---

## 📦 Installation & Setup

```bash
# 1️⃣ Clone the repository
git clone https://github.com/<your-username>/RateFlow.git

# 2️⃣ Navigate to the project folder
cd RateFlow

# 3️⃣ Install dependencies
npm install

# 4️⃣ Start the server
npm run dev
```
# ⚙️ How to Run

### 🖥️ Server will start on:
http://localhost:3000

## 🖥️ Frontend Preview

A clean, **one-page dashboard** displaying **USD→ARS** and **USD→BRL** rates **side by side**.  
Auto-refreshes every **60 seconds** and includes buttons to **manually refresh** or **view averages instantly**.

<img width="1365" height="582" alt="image" src="https://github.com/user-attachments/assets/27473483-bad0-4445-989d-d1b73c95fd35" />



---

## 🌎 API Endpoints

### 🇦🇷 ARS (Argentine Peso)

| Endpoint | Description |
|-----------|-------------|
| `/ars/quotes` | Returns live USD→ARS quotes |
| `/ars/average` | Returns average buy/sell prices |
| `/ars/slippage` | Shows % deviation from the average |

---

### 🇧🇷 BRL (Brazilian Real)

| Endpoint | Description |
|-----------|-------------|
| `/brl/quotes` | Returns live USD→BRL quotes |
| `/brl/average` | Returns average buy/sell prices |
| `/brl/slippage` | Shows % deviation from the average |

---

### 🌍 Combined

| Endpoint | Description |
|-----------|-------------|
| `/quotes` | Returns both ARS and BRL data |
| `/health` | Server status check |

---


---

## ⚡ Example Response

```json
{
  "brl": [
    {
      "source": "https://wise.com/",
      "buy_price": 5.50,
      "sell_price": 5.65
    }
  ],
  "ars": [
    {
      "source": "https://www.ambito.com/",
      "buy_price": 1425,
      "sell_price": 1445
    }
  ]
}
