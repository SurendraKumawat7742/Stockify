import React from 'react';
function Hero() {
    return (
        <div class="container-fluid" id="supportHero">
            <div class="p-5" id="supportWrapper">
                <h3>Support Portal</h3>
                <a href="">Track Tickets</a>
            </div>
            <div class="row p-5">
                <div class="col-1"></div>
                <div class="col-6 p-5">
                    <h1 class="fs-3">Search for an answer or browse help topics to create ticket</h1>
                    <input placeholder="Eg. how do i activate F&O, why is my order getting rejected.."/>
                    <br></br>
                    <br></br>
                    <a href="">Track account opening</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="">Track segment activation</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="">Intraday margins</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <a href="">Kite user manual</a>
                </div>
                <div class="col-5 p-5">
                    <h1 class="fs-3">Featured</h1>
                    <ol>
                        <li><a href="">Current Takeovers and Delisting - January 2024</a></li>
                        <br></br>
                        <li><a href="">Latest Intraday Leverages - MIS & CO</a></li>
                    </ol>
                </div>
            </div>
        </div>
     );
}

export default Hero;