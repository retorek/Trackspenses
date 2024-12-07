import React, {useState, useRef, useLayoutEffect} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faStar as faRegStar} from "@fortawesome/free-regular-svg-icons"
import {faStar} from '@fortawesome/free-solid-svg-icons'

export default function ReviewCard(props){
    
    const [expandText, setExpandText] = useState(false)

    const textRef = useRef()

    useLayoutEffect(() => {
        console.log(textRef.current.scrollHeight, textRef.current.clientHeight, props.review.name);
      }, [props.review.name, textRef]);    

    return (
        <div onMouseEnter={() => setExpandText(true)} onMouseLeave={() => setExpandText(false)}
              style={ expandText ? {
                padding: "20px",
                textAlign: "center",
                backgroundColor: "#f8f9fa", 
                borderRadius: "8px",
                margin: "0 auto",
                maxWidth: "600px",
                minHeight: "160px"
              } : 
              {
                padding: "20px",
                textAlign: "center",
                backgroundColor: "#f8f9fa",
                borderRadius: "8px",
                margin: "0 auto",
                maxWidth: "600px",
                height: "160px"
              }
            }
            >
              <h5 style={{height: "40px"}}>{props.review.name}</h5>
              <p 
                ref={textRef}
                style=
                {
                    expandText ? 
                    {
                        fontStyle: "italic",
                        overflow: "visible",
                        minHeight: "40px",
                    }
                    : 
                    {
                        overflow: "hidden",
                        textOverflow: "clip",
                        height: "40px",
                        fontStyle: "italic"
                    }
                } 
                key={props.review.index}>
                "
                    {props.review.text}
                "
              </p>
              <div style={{paddingBlockEnd: "0px"}}>
                {
                  [...Array(props.review.rating)].map((_, index) => {
                    return <FontAwesomeIcon key={index} icon={faStar} style={{color: "#ffc107"}}/>
                  })}
                {
                  [...Array(5 - props.review.rating)].map((_, index) => {
                    return <FontAwesomeIcon key={index} icon={faRegStar} style={{color: "#ffc107"}}/>
                  })
                }
              </div>
            </div>
    );
}