import React from "react";

function Hero() {
  return (
    <section className="container-fluid" id="supportHero">
      
      <div id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Tickets</a>
      </div>

      <div className="row" id="supportContent">
        
        <div className="col-6">
          <h1 className="fs-3">
            Search for an answer or browse help topics
            <br />
            to create a ticket
          </h1>

          <input
            placeholder="Eg. how do I activate F&O, why is my order getting rejected..."
          />

          <div id="quickLinks">
            <a href="">Track account opening</a>
            <a href="">Track segment activation</a>
            <a href="">Intraday margins</a>
            <a href="">Kite user manual</a>
          </div>
        </div>

        <div className="col-6" id="featured">
          <h1 className="fs-3">Featured</h1>

          <ol>
            <li>
              <a href="">Current Takeovers and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday leverages - MIS & CO</a>
            </li>
          </ol>
        </div>

      </div>
    </section>
  );
}

export default Hero;