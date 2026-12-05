import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
// import api from "../api";


const Menu = ({ user, onLogout }) => {

  // const [selectedMenu, setSelectedMenu] = useState(0);

  const [isProfileDropDownOpen, setisProfileDropdownOpen] = useState(false);

  const location = useLocation();

  // const handleMenuClick = (index) => {
  //   setSelectedMenu(index);
  // }

  const handleProfileClick = () => {
    setisProfileDropdownOpen((prev) => !prev);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const displayName = user?.username || "USERID";

  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="menu-container">

      <img src="logo.png" alt="Logo" style={{ width: "50px" }} />

      <div className="menus">
        <ul>
          <li>
            <Link style={{ textDecoration: "none" }}
              to="/"
            >

              <p className={location.pathname === "/" ? activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }}
              to="/orders"
            >

              <p className={location.pathname === "/orders" ? activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }}
              to="/holdings"
            >

              <p className={location.pathname === "/holdings" ? activeMenuClass : menuClass}>Holdings</p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
            >
              <p className={location.pathname === "/positions" ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>

          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
            >
              <p className={location.pathname === "/funds" ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>


          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
            >
              <p className={location.pathname === "/apps" ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>

        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">{initials}</div>
          <p className="username">{displayName}</p>
        </div>

        {isProfileDropDownOpen && (
          <div className="profile-dropdown" style={{ padding: "8px 12px" }}>
            <p style={{ margin: "0 0 6px 0", fontSize: "0.85rem" }}>{user?.email}</p>

            <button type="button" onClick={onLogout}>
              Logout
            </button>

          </div>
        )}

      </div>
    </div>
  );
};

export default Menu;