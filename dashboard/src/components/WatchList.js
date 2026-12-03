import GeneralContext from "./GeneralContext";
import React, { useState, useContext } from "react";

import { Tooltip, Grow } from '@mui/material';

import { BarChartOutlined, KeyboardArrowDown, KeyboardArrowUp, MoreHoriz } from "@mui/icons-material";

import { watchlist } from "../data/data";


const WatchList = () => {
  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {watchlist.length} / 50</span>
      </div>

      <ul className="list">
        {watchlist.map((stock, index) => {
          return (
            <WatchListItem stock ={stock} key={index}/>
          )
        })}
      </ul>
    </div>
  );
};

export default WatchList;

const WatchListItem = ({stock}) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  }

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  }


  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item"> 
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : <KeyboardArrowUp  className="up" />}
        </div>
        <span className="price">{stock.price}</span>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const { openBuyWindow } = useContext(GeneralContext);

  const handleBuyClick = () => {
    openBuyWindow(uid);
  };

  return(
    <span className="actions">
      <span>
        <Tooltip 
        title="Buy (B)" 
        placement="top" 
        arrow
        slots={{ transition: Grow }}
        >
            <button type="button" className="buy" onClick={handleBuyClick}>Buy</button>
        </Tooltip>
        <Tooltip 
        title="Sell (S)" 
        placement="top" 
        arrow
        TransitionComponent={Grow}
        >
            <button className="sell">Sell</button>
        </Tooltip>
        <Tooltip 
        title="Analytics (A)" 
        placement="top" 
        arrow
        TransitionComponent={Grow}
        >
          <BarChartOutlined className="icon"/>
        </Tooltip>
        <Tooltip 
        title="More" 
        placement="top" 
        arrow
        TransitionComponent={Grow}
        >
            <MoreHoriz className="icon" />
        </Tooltip>
      </span>
    </span>
  );
};