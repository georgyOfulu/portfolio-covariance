# Portfolio Covariance — Two-Asset Portfolio Optimizer

A web application that helps you explore the trade-off between **risk** and **return** for a portfolio of two stocks using **Modern Portfolio Theory (MPT)**. Enter any two stock tickers, and the app computes the efficient frontier and identifies the **minimum-risk portfolio** allocation.

![Portfolio Optimizer](https://img.shields.io/badge/Flask-Python-blue) ![yfinance](https://img.shields.io/badge/Data-yfinance-green)

---

## What It Does

The app implements core ideas from **Modern Portfolio Theory** (Harry Markowitz, 1952):

- **Input:** Two stock symbols (e.g. `AAPL`, `MSFT`).
- **Data:** Fetches about one year of historical price data via [yfinance](https://pypi.org/project/yfinance/).
- **Calculation:** For many portfolio weights (from 0% to 100% in 5% steps), it computes:
  - **Expected annual return** (from mean daily returns, annualized).
  - **Portfolio risk** (annualized standard deviation of returns), including **covariance** between the two assets so diversification is reflected.
- **Output:**
  - An **efficient frontier** curve: risk (x-axis) vs expected return (y-axis).
  - The **minimum-risk portfolio**: the weight mix that minimizes volatility.
  - Interactive chart (Plotly) and a results panel with allocation and simple strategy notes.

So in one sentence: **it shows how spreading money between two stocks changes risk and return, and highlights the lowest-risk mix.**

---

## Features

- **Two-asset optimization** — Compare any two tickers (stocks, ETFs, etc.) supported by Yahoo Finance.
- **Efficient frontier** — Visual curve of risk vs return for different weight combinations.
- **Minimum-risk portfolio** — Automatically finds and displays the allocation with lowest volatility.
- **Interactive chart** — Hover over points to see exact weights, expected return, and risk.
- **Educational context** — Short explanation of MPT and an investment-strategy guide (conservative / moderate / aggressive).
- **Clean, responsive UI** — Single-page layout with Tailwind CSS and simple animations.

---

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Backend  | [Flask](https://flask.palletsprojects.com/) |
| Data     | [yfinance](https://pypi.org/project/yfinance/), [pandas](https://pandas.pydata.org/), [NumPy](https://numpy.org/) |
| Frontend | HTML, [Tailwind CSS](https://tailwindcss.com/), [Plotly.js](https://plotly.com/javascript/), vanilla JS |

---

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/georgyOfulu/portfolio-covariance.git
cd portfolio-covariance
```

### 2. Create a virtual environment (recommended)

```bash
python3 -m venv .venv
source .venv/bin/activate   # On Windows: .venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Start the app

```bash
python app.py
```

The server runs at **http://127.0.0.1:5001**. Open that URL in your browser, enter two tickers, and click **Calculate Optimal Portfolio**.

---

## Project Structure

```
portfolio-covariance/
├── app.py              # Flask app: routes, portfolio metrics, yfinance + numpy/pandas
├── requirements.txt    # Python dependencies
├── templates/
│   └── index.html      # Single-page UI (inputs, chart area, results panel)
├── static/
│   ├── style.css       # Custom styles
│   └── script.js       # Fetch /calculate, render Plotly chart, update results
└── README.md           # This file
```

---

## API (optional)

- **`GET /`** — Serves the main page (`index.html`).
- **`POST /calculate`** — Request body: `{ "ticker1": "AAPL", "ticker2": "MSFT" }`.  
  Returns JSON with:
  - `risks`, `returns`, `weights` — arrays defining the efficient frontier.
  - `min_risk` — object with `weight1`, `weight2`, `return`, `risk` for the minimum-risk portfolio.

You can call `/calculate` from scripts or other tools for headless use.

---

## Important Disclaimer

This tool is for **educational and demonstration purposes only**. It is not financial advice. Calculations use historical data and simplified assumptions; past performance does not guarantee future results. For real investment decisions, use qualified financial advice and your own due diligence.

---

## License

This project is open source. Use and modify it as you like; no warranty is provided.
