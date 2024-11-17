import React, {useState, useEffect} from "react";
import logo from "../assets/logo.jpeg";
import {Link} from "react-router-dom";
import {Nav} from "react-bootstrap"

export default function NavigationBar(){

    const logoStyle = {
        maxHeight: "100px"
    }

    const [navStyle, setNavStyle] = useState()

    const [linksStyle, setLinksStyles] = useState()
   
    const [seperationStyle, setSeperationStyle] = useState()

    const anchorStyle = {
        textDecoration : "none",
        color: "white",
        fontSize: "24px",
        fontFamily: "Inter"
    }

    const buttonStyle = {
        fontFamily: "Inter",
        fontSize: "24px",
        borderRadius: "7px",
        border: "none",
        color: "#01490A"
    }
 
    useEffect(() =>{
        const handleResize = () =>{
            if(window.innerWidth > 700){
                setNavStyle({
                    backgroundColor: "#01490A",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0 20px 0 20px"
                })
                setLinksStyles({
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                })
                setSeperationStyle({borderRight: "white 2px solid"})
            }else{
                setNavStyle({
                    backgroundColor: "#01490A",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexDirection: "row-reverse",
                    padding: "0 20px 0 20px"
                })
                setLinksStyles({
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    flexDirection: "column"
                })
                setSeperationStyle({})
            }
        }

        handleResize();
        window.addEventListener("resize", handleResize);
    }, [])

    return(
        <div style={navStyle}>
            <div >
                <img src={logo} alt="trackspenses Logo" style={logoStyle}/>
            </div>
            <Nav style={linksStyle}>
                <Nav.Link style={seperationStyle}><Link style={anchorStyle} to="/">Home</Link></Nav.Link>
                <Nav.Link style={seperationStyle}><Link style={anchorStyle} to="/aboutus">About Us</Link></Nav.Link>
                <Nav.Link style={seperationStyle}><Link style={anchorStyle} to="/contactus">Contact Us</Link></Nav.Link>
                <Nav.Link><Link to="/login"><button style={buttonStyle}><b>Login</b></button></Link></Nav.Link>
            </Nav>
        </div>
    );
}