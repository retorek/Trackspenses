import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.jpeg";
import { Link } from "react-router-dom";
import { Nav } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { jwtDecode } from "jwt-decode";

export default function NavigationBar() {
  const logoStyle = {
    maxHeight: "100px",
  };

  const [navStyle, setNavStyle] = useState();
  const [linksStyle, setLinksStyles] = useState();
  const [seperationStyle, setSeperationStyle] = useState();
  const [isAdmin, setIsAdmin] = useState(false); // State to track if user is admin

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
  };

  const buttonHoverStyle = {
    ...buttonStyle,
    backgroundColor: "#01490A",
    color: "white",
  };

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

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

    const checkAdminStatus = () => {
      const token = localStorage.getItem("authToken");
      if (token) {
        // Assuming the user's role is saved in localStorage (you may adjust it if it's different)
        const {role} = jwtDecode(token); // Replace with actual role check logic
        console.log(role)
        if (role === "admin") {
          setIsAdmin(true);
        }
      }
    };

    handleResize();
    checkAdminStatus(); // Check if user is an admin
    window.addEventListener("resize", handleResize);
  }, []);

  return (
    <div style={navStyle}>
      <div>
        <img src={logo} alt="trackspenses Logo" style={logoStyle} />
      </div>
      <Nav style={linksStyle}>
        {[
          { to: "/", label: "Home" },
          { to: "/aboutus", label: "About Us" },
          { to: "/contactus", label: "Contact Us" },
          { to: "/profilemenupage", label: "Profile Menu" },
        ].map(({ to, label }, index) => (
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
        ))}
        <Nav.Link>
          <Link to="/signin">
            <button
              style={isHovered ? buttonHoverStyle : buttonStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <FontAwesomeIcon icon={faUser} style={{ marginRight: "5px" }} />
              <b>Log In</b>
            </button>
          </Link>
        </Nav.Link>

        {/* Admin-only button */}
        {isAdmin && (
          <Nav.Link>
            <Link to="/admindashboardpage">
              <button
                style={isHovered ? buttonHoverStyle : buttonStyle}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                Admin Dashboard
              </button>
            </Link>
          </Nav.Link>
        )}
      </Nav>
    </div>
  );
}
