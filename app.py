from flask import Flask, render_template, request, jsonify
import yfinance as yf
import numpy as np
import pandas as pd

app = Flask(__name__)

def calculate_portfolio_metrics(ticker1, ticker2, weights):
    # Get historical data
    stock1 = yf.Ticker(ticker1).history(period="1y")
    stock2 = yf.Ticker(ticker2).history(period="1y")
    
    # Calculate returns
    returns1 = stock1['Close'].pct_change()
    returns2 = stock2['Close'].pct_change()
    
    # Calculate portfolio metrics
    portfolio_returns = []
    portfolio_risks = []
    
    for weight in weights:
        # Portfolio return
        portfolio_return = (weight * returns1.mean() + (1-weight) * returns2.mean()) * 252
        
        # Portfolio risk (standard deviation)
        portfolio_var = (weight**2 * returns1.var() + 
                        (1-weight)**2 * returns2.var() + 
                        2 * weight * (1-weight) * returns1.cov(returns2)) * 252
        portfolio_risk = np.sqrt(portfolio_var)
        
        portfolio_returns.append(portfolio_return)
        portfolio_risks.append(portfolio_risk)
    
    # Find minimum risk portfolio
    min_risk_idx = np.argmin(portfolio_risks)
    min_risk_weight = weights[min_risk_idx]
    min_risk_return = portfolio_returns[min_risk_idx]
    min_risk = portfolio_risks[min_risk_idx]
    
    return {
        'risks': portfolio_risks,
        'returns': portfolio_returns,
        'weights': list(weights),
        'min_risk': {
            'weight1': float(min_risk_weight),
            'weight2': float(1 - min_risk_weight),
            'return': float(min_risk_return),
            'risk': float(min_risk)
        }
    }

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    ticker1 = data['ticker1']
    ticker2 = data['ticker2']
    
    weights = np.arange(0, 1.01, 0.05)  # 0 to 1 in 0.05 steps
    results = calculate_portfolio_metrics(ticker1, ticker2, weights)
    
    return jsonify(results)

if __name__ == '__main__':
    app.run(debug=True, port=5001) 