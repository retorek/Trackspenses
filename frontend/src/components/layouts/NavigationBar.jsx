import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.jpeg";
import { Link } from "react-router-dom";
import { Nav } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faShieldAlt } from "@fortawesome/free-solid-svg-icons";
import { jwtDecode } from "jwt-decode";

export default function NavigationBar() {
  const logoStyle = {
    maxHeight: "100px",
  };

  const [navStyle, setNavStyle] = useState();
  const [linksStyle, setLinksStyles] = useState();
  const [seperationStyle, setSeperationStyle] = useState();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Track if the user is logged in

  const anchorStyle = {
    textDecoration: "none",
    color: "white",
    fontSize: "24px",
    fontFamily: "Inter",
    transition: "color 0.3s",
  };

  const anchorHoverStyle = {
    color: "#97d069",
  };

  const buttonStyle = {
    fontFamily: "Inter",
    fontSize: "24px",
    borderRadius: "7px",
    border: "none",
    color: "#01490A",
    backgroundColor: "white",
    cursor: "pointer",
    transition: "background-color 0.3s, color 0.3s",
    alignItems: "center",
    gap: "5px",
  };

  const buttonHoverStyle = {
    ...buttonStyle,
    backgroundColor: "#01490A",
    color: "white",
  };

  const [isLoginHovered, setIsLoginHovered] = useState(false);
  const [isAdminHovered, setIsAdminHovered] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 700) {
        setNavStyle({
          backgroundColor: "#01490A",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 20px 0 20px",
        });
        setLinksStyles({
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        });
        setSeperationStyle({ borderRight: "white 2px solid" });
      } else {
        setNavStyle({
          backgroundColor: "#01490A",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row-reverse",
          padding: "0 20px 0 20px",
        });
        setLinksStyles({
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          flexDirection: "column",
        });
        setSeperationStyle({});
      }
    };

    const checkLoginStatus = () => {
      const token = localStorage.getItem("authToken");
      if (token) {
        const { role } = jwtDecode(token);
        setIsLoggedIn(true); // User is logged in
        if (role === "admin") {
          setIsAdmin(true); // User is admin
        }
      }
    };

    handleResize();
    checkLoginStatus();
    window.addEventListener("resize", handleResize);
  }, []);

  return (
    <div style={navStyle}>
      <div>
        <img src={logo} alt="trackspenses Logo" style={logoStyle} />
      </div>
      <Nav style={linksStyle}>
        {[{ to: "/", label: "Home" }, { to: "/aboutus", label: "About Us" }, { to: "/contactus", label: "Contact Us" }].map(
          ({ to, label }, index) => (
            <Nav.Link key={index} style={seperationStyle}>
              <Link
                to={to}
                style={anchorStyle}
                onMouseEnter={(e) => (e.target.style.color = anchorHoverStyle.color)}
                onMouseLeave={(e) => (e.target.style.color = anchorStyle.color)}
              >
                {label}
              </Link>
            </Nav.Link>
          )
        )}

        {/* Display "Log In" button if not logged in */}
        {!isLoggedIn && (
          <Nav.Link>
            <Link to="/signin">
              <button
                style={isLoginHovered ? buttonHoverStyle : buttonStyle}
                onMouseEnter={() => setIsLoginHovered(true)}
                onMouseLeave={() => setIsLoginHovered(false)}
              >
                <FontAwesomeIcon icon={faUser} />
                <b>Log In</b>
              </button>
            </Link>
          </Nav.Link>
        )}

        {/* Display "Profile Menu" if the user is logged in */}
        {isLoggedIn && (
          <Nav.Link>
            <Link to="/profilemenupage">
              <button
                style={isLoginHovered ? buttonHoverStyle : buttonStyle}
                onMouseEnter={() => setIsLoginHovered(true)}
                onMouseLeave={() => setIsLoginHovered(false)}
              >
                <FontAwesomeIcon icon={faUser} />
                <b>Profile Menu</b>
              </button>
            </Link>
          </Nav.Link>
        )}

        {/* Display "Admin Dashboard" if the user is an admin */}
        {isAdmin && (
          <Nav.Link>
            <Link to="/admindashboardpage">
              <button
                style={isAdminHovered ? buttonHoverStyle : buttonStyle}
                onMouseEnter={() => setIsAdminHovered(true)}
                onMouseLeave={() => setIsAdminHovered(false)}
              >
                <FontAwesomeIcon icon={faShieldAlt} />
                <b>Admin Dashboard</b>
              </button>
            </Link>
          </Nav.Link>
        )}
      </Nav>
    </div>
  );
}
