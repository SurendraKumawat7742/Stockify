import React from 'react';
function NotFound() {
    return (
        <div className="container p-5 mb-5">
            <div className="row">
                <div className="col">
                    <h1 className="mt-5" style={{marginTop:"20px"}}>404</h1>
                    <h1>Kiaan couldn’t find that page</h1>
                    <p>We couldn’t find the page you were looking for. Visit Zerodha’s home page</p>
                </div>
                <div className="col">
                    <img src='https://zerodha.com/static/images/kiaan404.jpg' alt='Hero Image' className="mb-5"/>
                </div>
            </div>
        </div>
     );
}

export default NotFound;