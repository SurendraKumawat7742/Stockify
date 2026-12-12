import React from 'react';
function Universe() {
    return (
        <div className="container">
            <div className="row mt-5 text-center text-muted">
                <h3 className="mt-5">The Zerodha Universe</h3>
                <p className="mt-3">Extend your trading and investment experience even further with our partner platforms</p>
            </div>

            <div className="row text-center p-5 text-grey">
                <div className="col ">
                    <img src="Images/zerodhaFundhouse.png" style={{width:"45%"}}/>
                    <br></br><br></br>
                    <p className="mb-5">Our asset management venture
                        that is creating simple and transparent index
                        funds to help you save for your goals.
                    </p>

                    <img src="Images/streakLogo.png" style={{width:"45%"}}/>
                    <br></br><br></br>
                    <p className="">Systematic trading platform
                        that allows you to create and backtest
                        strategies without coding.</p>
                </div>
                <div className="col">
                    <img src="Images/sensibullLogo.svg" style={{width:"45%"}}/>
                    <br></br><br></br>
                    <p className="mb-5">Options trading platform that lets you
                        create strategies, analyze positions, and examine
                        data points like open interest, FII/DII, and more.</p>

                    <img src="Images/smallcaseLogo.png" style={{width:"45%"}}/>
                    <br></br><br></br>
                    <p className="">Thematic investing platform
                        that helps you invest in diversified
                        baskets of stocks on ETFs.</p>
                </div>
                <div className="col ">
                    <img src="https://zerodha.com/static/images/partners/tijori.svg" style={{width:"30%"}}/>
                    <br></br><br></br>
                    <p className="mb-5">Investment research platform
                        that offers detailed insights on stocks,
                        sectors, supply chains, and more.</p>

                    <img src="Images/dittoLogo.png" style={{width:"30%"}}/>
                    <br></br><br></br>
                    <p className="">Personalized advice on life
                        and health insurance. No spam
                        and no mis-selling.</p>
                </div>
            </div>
        </div>
     );
}

export default Universe;