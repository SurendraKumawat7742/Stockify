import React from 'react';
function Hero() {
    return (
        <div className="container">
            <div className="row mt-5 p-5 text-center text-muted">
                <h2 className="text-grey mb-4">Charges</h2>
                <p className="text-muted" style={{fontSize:"20px"}}>List of all charges and taxes</p>
            </div>

            <div className="row text-center p-5 text-muted">
                <div className="col p-5">
                    <img src="Images/pricing0.svg" />
                    <h3 className="mb-4">Free equity delivery</h3>
                    <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>
                <div className="col p-5">
                    <img src="https://zerodha.com/static/images/other-trades.svg" />
                    <h3 className="mb-4">Intraday and F&O trades</h3>
                    <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>
                <div className="col p-5">
                    <img src="Images/pricing0.svg" />
                    <h3 className="mb-4">Free direct MF</h3>
                    <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
     );
}

export default Hero;