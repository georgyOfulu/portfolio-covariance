function calculatePortfolio() {
    const ticker1 = document.getElementById('ticker1').value.toUpperCase();
    const ticker2 = document.getElementById('ticker2').value.toUpperCase();
    
    // Enhanced button loading state
    const button = document.querySelector('.calculate-btn');
    button.disabled = true;
    button.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Optimizing Portfolio...</span>
    `;
    
    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            ticker1: ticker1,
            ticker2: ticker2
        })
    })
    .then(response => response.json())
    .then(data => {
        const trace = {
            x: data.risks,
            y: data.returns,
            mode: 'lines',
            type: 'scatter',
            showlegend: false,
            line: {
                color: 'rgba(37, 99, 235, 0.8)',
                width: 3,
                shape: 'spline',
                smoothing: 1.3
            },
            hoverinfo: 'skip'
        };

        const pointsTrace = {
            x: data.risks,
            y: data.returns,
            mode: 'markers',
            type: 'scatter',
            showlegend: false,
            marker: {
                size: 6,
                color: data.returns,
                colorscale: [
                    [0, 'rgba(37, 99, 235, 0.3)'],
                    [1, 'rgba(37, 99, 235, 0.8)']
                ],
                line: {
                    color: '#ffffff',
                    width: 1
                }
            },
            text: data.weights.map(w => `
                <b style="font-family: 'Inter', sans-serif; color: #1e293b; font-size: 14px; padding: 4px 0;">Portfolio Allocation</b><br>
                <span style="color: #475569; font-family: 'Inter', sans-serif;">${ticker1}: ${(w*100).toFixed(1)}%</span><br>
                <span style="color: #475569; font-family: 'Inter', sans-serif;">${ticker2}: ${((1-w)*100).toFixed(1)}%</span><br>
                <br>
                <span style="color: #475569; font-family: 'Inter', sans-serif;">Expected Return: ${(data.returns[data.weights.indexOf(w)]*100).toFixed(1)}%</span><br>
                <span style="color: #475569; font-family: 'Inter', sans-serif;">Risk: ${(data.risks[data.weights.indexOf(w)]*100).toFixed(1)}%</span>
            `),
            hoverinfo: 'text',
            hoverlabel: {
                bgcolor: 'white',
                bordercolor: 'rgba(37, 99, 235, 0.8)',
                font: {family: 'Inter, sans-serif'}
            }
        };

        const layout = {
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            title: {
                text: 'Portfolio Risk-Return Analysis',
                font: {
                    size: 24,
                    family: 'Inter, sans-serif',
                    color: '#1e293b'
                },
                y: 0.95
            },
            xaxis: {
                title: {
                    text: 'Risk (Standard Deviation)',
                    font: {
                        size: 14,
                        family: 'Inter, sans-serif',
                        color: '#64748b'
                    },
                    standoff: 25
                },
                tickformat: '.1%',
                showgrid: false,
                zeroline: true,
                zerolinecolor: '#e2e8f0',
                zerolinewidth: 1,
                tickfont: {
                    family: 'Inter, sans-serif',
                    color: '#64748b',
                    size: 12
                }
            },
            yaxis: {
                title: {
                    text: 'Expected Annual Return',
                    font: {
                        size: 14,
                        family: 'Inter, sans-serif',
                        color: '#64748b'
                    },
                    standoff: 25
                },
                tickformat: '.1%',
                showgrid: false,
                zeroline: true,
                zerolinecolor: '#e2e8f0',
                zerolinewidth: 1,
                tickfont: {
                    family: 'Inter, sans-serif',
                    color: '#64748b',
                    size: 12
                }
            },
            annotations: [{
                x: data.min_risk.risk,
                y: data.min_risk.return,
                xref: 'x',
                yref: 'y',
                text: 'Minimum Risk Portfolio',
                showarrow: true,
                arrowhead: 2,
                arrowsize: 1,
                arrowcolor: '#16a34a',
                ax: 40,
                ay: -40,
                font: {
                    family: 'Inter, sans-serif',
                    size: 12,
                    color: '#1e293b'
                },
                bordercolor: '#16a34a',
                borderwidth: 1,
                borderpad: 4,
                bgcolor: '#ffffff',
                opacity: 0.9
            }],
            showlegend: false,
            margin: {
                l: 70,
                r: 30,
                t: 80,
                b: 70
            },
            shapes: [{
                type: 'rect',
                xref: 'paper',
                yref: 'paper',
                x0: 0,
                y0: 0,
                x1: 1,
                y1: 1,
                line: {
                    color: 'rgba(229, 231, 235, 0.5)',
                    width: 1
                }
            }]
        };

        const config = {
            responsive: true,
            displayModeBar: 'hover',
            displaylogo: false,
            modeBarButtonsToRemove: [
                'select2d',
                'lasso2d',
                'autoScale2d',
                'hoverClosestCartesian',
                'hoverCompareCartesian',
                'toggleSpikelines'
            ],
            toImageButtonOptions: {
                format: 'png',
                filename: 'portfolio-analysis',
                height: 800,
                width: 1200,
                scale: 2
            }
        };

        Plotly.newPlot('plot', [trace, pointsTrace], layout, config);

        // Update results with enhanced styling
        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = `
            <div class="space-y-6">
                <div class="space-y-2">
                    <h3 class="text-2xl font-semibold text-gray-900">Portfolio Analysis</h3>
                    <p class="text-gray-600 text-sm leading-relaxed">
                        The efficient frontier represents the optimal portfolios that offer the highest expected return for a defined level of risk.
                    </p>
                </div>
                
                <div class="bg-blue-50/50 rounded-2xl p-6 border border-blue-100">
                    <h4 class="text-lg font-semibold text-gray-900 mb-4">Minimum Risk Portfolio</h4>
                    <div class="space-y-3">
                        <div class="flex justify-between items-center">
                            <span class="text-gray-600">${ticker1}</span>
                            <span class="font-medium text-gray-900 bg-blue-100/50 px-3 py-1 rounded-full">${(data.min_risk.weight1*100).toFixed(1)}%</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-600">${ticker2}</span>
                            <span class="font-medium text-gray-900 bg-blue-100/50 px-3 py-1 rounded-full">${(data.min_risk.weight2*100).toFixed(1)}%</span>
                        </div>
                        <div class="h-px bg-blue-100 my-3"></div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-600">Expected Return</span>
                            <span class="font-medium text-gray-900 bg-green-100/50 px-3 py-1 rounded-full">${(data.min_risk.return*100).toFixed(1)}%</span>
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-gray-600">Risk</span>
                            <span class="font-medium text-gray-900 bg-red-100/50 px-3 py-1 rounded-full">${(data.min_risk.risk*100).toFixed(1)}%</span>
                        </div>
                    </div>
                </div>
                
                <div class="space-y-4">
                    <h4 class="text-lg font-semibold text-gray-900">Investment Strategy Guide</h4>
                    <div class="space-y-3">
                        <div class="p-4 rounded-xl bg-gradient-to-r from-blue-50/50 to-indigo-50/50 border border-blue-100/50">
                            <p class="font-medium text-gray-900 mb-1">Conservative Investors</p>
                            <p class="text-sm text-gray-600">Consider the minimum risk portfolio for the lowest volatility</p>
                        </div>
                        <div class="p-4 rounded-xl bg-gradient-to-r from-indigo-50/50 to-purple-50/50 border border-indigo-100/50">
                            <p class="font-medium text-gray-900 mb-1">Moderate Investors</p>
                            <p class="text-sm text-gray-600">Look for portfolios slightly to the right of the minimum risk point</p>
                        </div>
                        <div class="p-4 rounded-xl bg-gradient-to-r from-purple-50/50 to-pink-50/50 border border-purple-100/50">
                            <p class="font-medium text-gray-900 mb-1">Aggressive Investors</p>
                            <p class="text-sm text-gray-600">Explore portfolios further right on the curve for higher potential returns</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Reset button state with success indication
        button.innerHTML = `<span>Calculate Optimal Portfolio</span>`;
        button.disabled = false;
    })
    .catch(error => {
        console.error('Error:', error);
        button.disabled = false;
        button.innerHTML = `<span>Calculate Optimal Portfolio</span>`;
        
        // Show error message
        const resultsDiv = document.getElementById('results');
        resultsDiv.innerHTML = `
            <div class="p-4 rounded-xl bg-red-50 border border-red-100">
                <h4 class="text-lg font-semibold text-red-800 mb-2">Error</h4>
                <p class="text-sm text-red-600">Unable to calculate portfolio optimization. Please check your inputs and try again.</p>
            </div>
        `;
    });
} 