import React from "react";
import { NavLink } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";

const navItems = [
  { label: "Home", path: "/" },
  { label: "My Quiz", path: "/myquiz" },
  { label: "Play Quiz", path: "/play" },
  { label: "Create Quiz", path: "/create" },
];

const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        backgroundImage: `url(${process.env.PUBLIC_URL + "/qpp.jpg"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#fff",
      }}
    >
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Quiz Platform
        </Typography>
        {navItems.map((item) => (
          <Button
            key={item.path}
            component={NavLink}
            to={item.path}
            style={({ isActive }) => ({
              color: isActive ? "#ff0022" : "#fff",
              fontWeight: isActive ? "bold" : "normal",
              textDecoration: "none",
            })}
          >
            {item.label}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
