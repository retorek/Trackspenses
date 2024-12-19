import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Feature(props) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                position: "relative", // Position for the icon and text
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div
                style={{
                    fontSize: "clamp(14px, 5vw, 28px)",
                    verticalAlign: "top",
                    display: "flex",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    cursor: "pointer",
                    transition: "transform 0.3s ease", // Smooth animation
                }}
            >
                <FontAwesomeIcon 
                    icon={props.icon} 
                    style={{
                        color: isHovered ? "#86af49" : "#01490A", // Change color on hover
                        width: "clamp(20px, 5vw, 40px)", 
                        height: "clamp(20px, 5vw, 40px)",
                        transform: isHovered ? "scale(1.2)" : "scale(1)", // Grow icon on hover
                        transition: "transform 0.3s ease, color 0.3s ease", // Smooth scaling and color transition
                    }} 
                />
                
                <vr 
                    style={{
                        borderRight: "2px solid #01490A",
                        padding: "10px",
                        height: "clamp(20px, 5vw, 40px)",
                        margin: "10px"
                    }} 
                />
                
                {props.text}
            </div>
        </div>
    );
}
