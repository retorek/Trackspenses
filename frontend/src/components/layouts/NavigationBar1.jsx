import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.jpeg";
import { Link } from "react-router-dom";
import { Nav } from "react-bootstrap";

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
    color: "#97d069", // Highlight color when hovered
  };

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
        <Nav.Link style={seperationStyle}>
          <Link
            to="/"
            style={anchorStyle}
            onMouseEnter={(e) => (e.target.style.color = anchorHoverStyle.color)}
            onMouseLeave={(e) => (e.target.style.color = anchorStyle.color)}
          >
            Home
          </Link>
        </Nav.Link>
        <Nav.Link style={seperationStyle}>
          <Link
            to="/aboutus"
            style={anchorStyle}
            onMouseEnter={(e) => (e.target.style.color = anchorHoverStyle.color)}
            onMouseLeave={(e) => (e.target.style.color = anchorStyle.color)}
          >
            About Us
          </Link>
        </Nav.Link>
        <Nav.Link style={seperationStyle}>
          <Link
            to="/contactus"
            style={anchorStyle}
            onMouseEnter={(e) => (e.target.style.color = anchorHoverStyle.color)}
            onMouseLeave={(e) => (e.target.style.color = anchorStyle.color)}
          >
            Contact Us
          </Link>
        </Nav.Link>
        <Nav.Link style={seperationStyle}>
          <Link
            to="/profilemenupage"
            style={anchorStyle}
            onMouseEnter={(e) => (e.target.style.color = anchorHoverStyle.color)}
            onMouseLeave={(e) => (e.target.style.color = anchorStyle.color)}
          >
            Profile Menu
          </Link>
        </Nav.Link>
      </Nav>
    </div>
  );
}
