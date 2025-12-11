import React from "react";
function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <img src="media/images/largestBroker.svg" />
        </div>
        <div className="col-6 mt-5">
          <h2>Largest stock broker in India</h2>
          <p>
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row item-center mt-4 lh-lg ms-3">
            <ul className="col ">
              <li>Futures and Options</li>
              <li>Commodity derivatives</li>
              <li>Currency derivatives</li>
            </ul>
            <ul className="col">
              <li>Stocks & IPOS</li>
              <li>Direct mutual funds</li>
              <li>Bonds and Go</li>
            </ul>
          </div>
          <img className="w-75 mt-3" src="media/images/pressLogos.png" />
        </div>
      </div>
    </div>
  );
}

export default Awards;
