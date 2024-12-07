import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faFacebook} from "@fortawesome/free-brands-svg-icons"
import {faInstagram} from "@fortawesome/free-brands-svg-icons"
import {faXTwitter} from "@fortawesome/free-brands-svg-icons"

export default function Footer(){
    return(
        <div style={{
            fontFamily: "Instrument Serif",
            backgroundColor: "#01490A",
            height: "300px",
            color: "white",
            display: "flex",
            //justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
        }}>
            <h1 style={{
                margin: "40px"
            }}>
                Trackspenses
            </h1>
            <h3>
                "Your Guide to Financial Freedom"
                <hr style={{
                    height: "2px",
                    backgroundColor: "white",
                    opacity: "1"
                }}/>
            </h3>
            
            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                gap: "15px"
            }}>
                <FontAwesomeIcon icon={faFacebook} size="2xl"/>
                <FontAwesomeIcon icon={faInstagram} size="2xl"/>
                <FontAwesomeIcon icon={faXTwitter} size="2xl"/>
            </div>
        </div>
    );
}