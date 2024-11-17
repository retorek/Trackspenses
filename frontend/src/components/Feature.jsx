import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Feature(props){
    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
        }}>  
            <div style={{
                fontSize: "clamp(14px, 5vw, 28px)",
                verticalAlign: "top",
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center"
            }}>
                <FontAwesomeIcon icon={props.icon} style={{ color: "#01490A", width: "clamp(20px, 5vw, 40px)", height: "clamp(20px, 5vw, 40px)",}} />
                <vr style={{
                    borderRight: "2px solid #01490A",
                    padding: "10px",
                    height: "clamp(20px, 5vw, 40px)",
                    margin: "10px"
                }}/>
                {props.text}
            </div>
        </div>
    );
}