import React from "react";
function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
  coin,
}) {
    return(
        <div class="container">
            <div class="row">
                <div class="col-7 p-5 mb-5">
                    <img src={imageURL}/>
                </div>
                <div class="col-5 p-5 mt-5">
                    <h1>{productName}</h1>
                    <p class="fs-5 mb-4">{productDescription}</p>
                    <div class="mb-5">
                        <a href={learnMore} style={{textDecoration:"none", fontSize:"1.15rem"}}>Try Demo →</a>
                        <a href={learnMore} style={{marginLeft:"50px",textDecoration:"none", fontSize:"1.15rem"}}>Learn More →</a>
                    </div>
                    <div>
                        <a href={googlePlay}><img src="Images/googlePlayBadge.svg"/></a>
                        <a href={appStore} style={{marginLeft:"50px"}}><img src="Images/appstoreBadge.svg"/></a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
