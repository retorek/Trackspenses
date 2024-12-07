import React, {useEffect, useState} from "react";
import Feature from "../ui/Feature";
import '@fortawesome/fontawesome-svg-core/styles.css';


export default function FeaturesBlock(props){
    
    const [blockStyle, setBlockStyle] = useState({});
    const [featuresStyle, setFeaturesStyle]  = useState();
    
    useEffect(() => {
        const handleResize = () => {
            if(window.innerWidth > 1100){
                setBlockStyle({
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                })
                setFeaturesStyle({
                  width: "50%",
                  marginLeft: "20px",
                });
            }else{
                setBlockStyle({
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexDirection: "column"
                })
                setFeaturesStyle({
                  //width: "80%"
                })
            }
        };
    
        handleResize(); // Set initial font size
        window.addEventListener("resize", handleResize);
    
        return () => window.removeEventListener("resize", handleResize);
        }, []);
    
    return(
        <div
          style={blockStyle}
        >
          <div>
            <h1
              style={{
                fontSize: "clamp(27px, 5vw, 54px)",
              }}
            >
                Conquer Your Budget Goals
            </h1>
          </div>

          <div
            style={featuresStyle}
          >
           {
                props.features.map((elt) => {
                    return (<Feature
                        icon = {elt.icon}
                        text = {elt.text}
                    />)
                })
           } 
          </div>
        </div>
    );
}