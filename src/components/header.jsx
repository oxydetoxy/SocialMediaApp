import {
  AccountCircle,
  Add,
  Home,
  Search,
  HomeOutlined,
  AccountCircleOutlined,
  AddOutlined,
  SearchOutlined,
} from "@mui/icons-material";
import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="w-full p-4 bg-red-300 flex justify-center gap-40">
      <Link to="/">
        {currentPath === "/" ? (
          <Home className="!size-10" />
        ) : (
          <HomeOutlined className="!size-10" />
        )}
      </Link>

      <Link to="/newPost">
        {currentPath === "/newPost" ? (
          <Add className="!size-10" />
        ) : (
          <AddOutlined className="!size-10" />
        )}
      </Link>

      <Link to="/search">
        {currentPath === "/search" ? (
          <Search className="!size-10" />
        ) : (
          <SearchOutlined className="!size-10" />
        )}
      </Link>

      <Link to="/account">
        {currentPath === "/account" ? (
          <AccountCircle className="!size-10" />
        ) : (
          <AccountCircleOutlined className="!size-10" />
        )}
      </Link>
    </div>
  );
};

export default Header;
