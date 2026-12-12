import React from 'react';
function Education() {
    return (
        <div className="container mb-5">
            <div className="row mt-5">
                <div className="col-6 mb-5">
                    <img src='Images/education.svg'></img>
                </div>
                <div className="col-6">
                   <h3 className="mb-5">Free and open market education</h3>
                   <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href='' className='mr-5 ,mb-5' style={{textDecoration:"none"}}>Varsity &nbsp; <i class="fa-solid fa-arrow-right mb-5"></i></a>
                    <p>Trading Q&A, the most active trading adn investment community in india for all your market related queries.</p>
                    <a href='' className='mr-5 mb-5' style={{textDecoration:"none"}}>TradingQ&A &nbsp; <i class="fa-solid fa-arrow-right mb-5"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;