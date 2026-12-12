import React from 'react';
function RightSection(
    {imageURL,
    productName,
    productDescription,
    learnMore,}
) {
    return (
            <div class="container">
                <div class="row">
                    <div class="col-6 p-5 mt-5">
                        <h1>{productName}</h1>
                        <p class="fs-5 mb-4">{productDescription}</p>
                        <div class="mb-5">
                           <a href={learnMore} style={{textDecoration:"none", fontSize:"1.15rem"}}>Learn More →</a>
                        </div>
                    </div>
                    <div class="col-6">
                        <img src={imageURL}/>
                    </div>
                </div>
            </div>
     );
}

export default RightSection;