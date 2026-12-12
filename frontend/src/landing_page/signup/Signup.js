import React from 'react';
function Signup() {
    return (
        <div class="container">
            <div class="row p-5 mt-5 text-center mb-5">
                <h1 class="fs-3 mb-4">Open a free demat and trading account online</h1>
                <p class="text-muted fs-5">Start investing brokerage free and join a community of 1.6+ crore investors and traders</p>
            </div>

            <div class="row p-5 mt-5 mb-5">
                <div class="col">
                    <img src="Images/signup.png"  style={{width:"90%", marginLeft:"8rem"}}/>
                </div>
                <div class="col ml-5" style={{marginLeft:"5rem"}}>
                    <h1 class="mb-3">Signup now</h1>
                    <p class="mb-3">Or track your existing application</p>
                    <div className="flex items-center border rounded-lg px-1 py-1 mb-4">
                        <img src="https://flagcdn.com/w20/in.png" alt="India" className="w-1 h-1 mr-2" />
                        <span className="mr-5 font-medium">+91</span>
                        <input type="tel" placeholder="Enter your mobile number" className="flex-1 outline-none" maxLength={10} />
                    </div>
                    <button type="button" class="btn btn-primary d-grid gap-2 col-6 mb-4">Get OTP</button>
                    <p class="mb-4" style={{fontSize:"0.75rem"}}>By proceeding, you agree to the Zerodha <a href="#" style={{textDecoration:"none"}}>terms</a> & <a href="#" style={{textDecoration:"none"}}>privacy policy</a></p>
                    <hr></hr>
                    <p style={{fontSize:"0.85rem"}}>Looking to open NRI account? <a href="#" style={{fontSize:"0.75rem"}}>Click here</a></p>
                </div>
            </div>

            <div class="row p-5 mt-5 mb-5 ">
                <h1 class="fs-3 text-center mb-5">Investment options with Zerodha demat account</h1>
                <div class="col mt-5 mb-5">
                    <div class="mb-5" style={{display:"flex", marginLeft:"5rem"}}>
                        <img src="Images/stocks.svg"/>
                        <div style={{marginLeft:"2.5rem"}}>
                            <h1 class="fs-3">Stocks</h1>
                            <p>Invest in all exchange-listed securities</p>
                        </div>
                    </div>
                    <div style={{display:"flex", marginLeft:"4rem"}}>
                        <img src="Images/ipo.svg"/>
                        <div style={{marginLeft:"2.5rem"}}>
                            <h1 class="fs-3">IPO</h1>
                            <p>Apply to the latest IPOs instantly via UPI</p>
                        </div>
                    </div>
                </div>
                <div class="col mt-5 mb-5">
                    <div style={{display:"flex"}}>
                        <img src="Images/mutual_funds.svg"/>
                        <div class="mb-5" style={{marginLeft:"2.5rem"}}>
                            <h1 class="fs-3">Mutual_funds</h1>
                            <p>Invest in commission-free direct mutual funds </p>
                        </div>
                    </div>
                    <div style={{display:"flex"}}>
                        <img src="Images/future.svg"/>
                        <div style={{marginLeft:"2.5rem"}}>
                            <h1 class="fs-3">Future & options</h1>
                            <p>Hedge and mitigate market risk through simplified F&O trading</p>
                        </div>
                    </div>
                </div>
                <div class="text-center">
                    <button class="btn btn-primary btn-lg">Explore Investments</button>
                </div>
            </div>

            <div class="row p-5 mt-5 mb-5" style={{backgroundColor:"#fafafb"}}>
                <h1 class="fs-3 text-center mb-5">Steps to open a demat account with Zerodha</h1>
                <div class="col text-center" style={{marginLeft:"8rem"}}>
                    <img src="Images/steps.svg"/>
                </div>
                <div class="col">
                    <div class="">
                        <div class="">01</div>
                        <p class="">Enter the requested details</p>
                    </div>
                    <div class="">
                        <div class="">02</div>
                        <p class="">Complete e-sign &amp; verification</p>
                    </div>
                    <div class="">
                        <div class="">03</div>
                        <p class="">Start investing!</p>
                    </div>
                </div>
            </div>

            <div class="row p-5 mt-5">
                <div class="col text-center" style={{marginTop:"9rem"}}>
                    <img src="Images/benefits.svg" style={{width:"50%"}}/>
                    <h1 class="fs-4 mb-5 mt-5">Benefits of opening a Zerodha demat account</h1>
                </div>
                <div class="col">
                    <div>
                        <h1 class="mb-4 fs-4">Unbeatable pricing</h1>
                        <p class="text-muted mb-5">Zero charges for equity & mutual fund investments. Flat ₹20 fees for intraday and F&O trades.</p>
                    </div>
                    <div>
                        <h1 class="mb-4 fs-4">Best investing experience</h1>
                        <p class="text-muted mb-5">Simple and intuitive trading platform with an easy-to-understand user interface.</p>
                    </div>
                    <div>
                        <h1 class="mb-4 fs-4">No spam or gimmicks</h1>
                        <p class="text-muted mb-5">Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.</p>
                    </div>
                    <div>
                        <h1 class="mb-4 fs-4">The Zerodha universe</h1>
                        <p class="text-muted mb-5">More than just an app — gain free access to the entire ecosystem of our partner products.</p>
                    </div>
                </div>
            </div>

            <div class="row p-5 mt-5">
                <h1 class="text-center fs-3">Explore different account types</h1>
                <div class="col-4">
                    
                </div>
                <div class="col-4">

                </div>
                <div class="col-4">

                </div>
            </div>

            <div class="row p-5" style={{marginLeft:"2rem"}}>
                <h1 class="fs-4">FAQs</h1>
            </div>

            <div class="row p-5 mt-5 mb-3 text-center">
                <h1 calss="fs-2 mb-5">Open a Zerodha account</h1>
                <p class="mt-4 fs-5 text-muted">Simple and intuitive apps · ₹0 for investments · ₹20 for intraday and F&O trades.</p>
                <button className="p-2 btn btn-primary fs-5 mb-4 mt-4" style={{width:"20%", margin:"0 auto"}}>Signup now</button>
            </div>
        </div>
     );
}

export default Signup;