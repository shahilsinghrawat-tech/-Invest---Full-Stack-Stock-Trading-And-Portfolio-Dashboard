import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import axios from "axios";
import api from "../api";


const Funds = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [addedFunds, setAddedFunds] = useState(0);

  const openingBalance = 4043.1;
  const baseUsedMargin = 3757.3;

  useEffect(() => {
    let active = true;
    api
      .get("/allOrders")
      .then((res) => {
        if (active) setAllOrders(res.data || []);
      })
      .catch((err) => {
        console.error("failed to fetch orders for funds", err);
      });

      return () => {
        active = true;
      };
  }, []);

  const ordersUsedMargin = allOrders
    .filter((order) => order.mode === "BUY")
    .reduce(
      (sum, order) => sum + (Number(order.qty) || 0) * (Number(order.price) || 0), 0
    );

  const usedMargin = baseUsedMargin + ordersUsedMargin;
  const availableCash = Math.max(0, openingBalance + addedFunds - ordersUsedMargin);
  const availableMargin = availableCash;

  const handleAddFunds = () => {
    setAddedFunds((prev) => prev + 1000);
  };

  const handleWithdraw = () => {
    if(availableCash >= 1000) {
      setAddedFunds((prev) => prev - 1000);
    }
  };


  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI </p>
        <Link to ="" className="btn btn-green" onClick={handleAddFunds}>Add funds</Link>
        <Link to="" className="btn btn-blue" onClick={handleWithdraw}>Withdraw</Link>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">{availableMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Used margin</p>
              <p className="imp">{usedMargin.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Available cash</p>
              <p className="imp">{availableCash.toFixed(2)}</p>
            </div>
            <hr />
            <div className="data">
              <p>Opening Balance</p>
              <p>{openingBalance.toFixed(2)}</p>
            </div>
            <div className="data">
              <p>Payin</p>
              <p>{(4064.00 + addedFunds).toFixed(2)}</p>
            </div>
            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>
            <hr />
            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>
            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div> 
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;