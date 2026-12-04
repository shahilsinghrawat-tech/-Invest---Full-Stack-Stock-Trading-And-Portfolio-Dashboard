import React, { useState, useEffect, useMemo } from "react";
import api from "../api";

const OPENING_BALANCE = 3740;

const formatCompact = (num) => {
  const value = Number(num) || 0;
  const abs = Math.abs(value);
  if (abs < 0.005) return "0.00";
  const sign = value < 0 ? "-" : "";
  if (abs >= 100000) return `${sign}${(abs / 100000).toFixed(2)}L`;
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(2)}k`;
  return `${sign}${abs.toFixed(2)}`;
};

const Summary = ({ user }) => {
  const [holdings, setHoldings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    Promise.all([api.get("/allHoldings"), api.get("/allOrders")])
      .then(([holdingsRes, ordersRes]) => {
        if (!active) return;
        setHoldings(Array.isArray(holdingsRes.data) ? holdingsRes.data : []);
        setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : []);
      })
      .catch((err) => {
        console.error("Failed to load summary data:", err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    let totalInvestment = 0;
    let currentValue = 0;

    for (const item of holdings) {
      const qty = Number(item.qty) || 0;
      const avg = Number(item.avg) || 0;
      const price = Number(item.price) || 0;

      totalInvestment += avg * qty;
      currentValue += price * qty;
    }

    const pnl = currentValue - totalInvestment;
    const pnlPercent =
      totalInvestment > 0 ? ((pnl / totalInvestment) * 100).toFixed(2) : "0.00";

    const marginsUsed = orders
      .filter((order) => order.mode === "BUY")
      .reduce(
        (sum, order) => sum + (Number(order.qty) || 0) * (Number(order.price) || 0),
        0
      );

    const marginAvailable = OPENING_BALANCE - marginsUsed;

    return {
      holdingsCount: holdings.length,
      totalInvestment,
      currentValue,
      pnl,
      pnlPercent,
      marginsUsed,
      marginAvailable,
    };
  }, [holdings, orders]);

  if (loading) {
    return (
      <div className="username">
        <h6>Loading summary...</h6>
      </div>
    );
  }

  const isProfit = stats.pnl >= 0;

  return (
    <>
      <div className="username">
        <h6>Hi, {user?.username || "User"}!</h6>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Equity</p>
        </span>

        <div className="data">
          <div className="first">
            <h3>{formatCompact(stats.marginAvailable)}</h3>
            <p>Margin available</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Margins used <span>{formatCompact(stats.marginsUsed)}</span>
            </p>
            <p>
              Opening balance <span>{formatCompact(OPENING_BALANCE)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>

      <div className="section">
        <span>
          <p>Holdings ({stats.holdingsCount})</p>
        </span>

        <div className="data">
          <div className="first">
            <h3 className={isProfit ? "profit" : "loss"}>
              {formatCompact(stats.pnl)}{" "}
              <small>
                {isProfit && Number(stats.pnlPercent) > 0 ? "+" : ""}
                {stats.pnlPercent}%
              </small>
            </h3>
            <p>P&amp;L</p>
          </div>
          <hr />

          <div className="second">
            <p>
              Current Value <span>{formatCompact(stats.currentValue)}</span>
            </p>
            <p>
              Investment <span>{formatCompact(stats.totalInvestment)}</span>
            </p>
          </div>
        </div>
        <hr className="divider" />
      </div>
    </>
  );
};

export default Summary;