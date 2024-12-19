import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.jpeg";
import { Link } from "react-router-dom";
import { Nav } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";

export default function NavigationBar() {
  const logoStyle = {
    maxHeight: "100px",
  };

  const [navStyle, setNavStyle] = useState();
  const [linksStyle, setLinksStyles] = useState();
  const [seperationStyle, setSeperationStyle] = useState();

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

    handleResize();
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
      </Nav>
    </div>
  );
}
