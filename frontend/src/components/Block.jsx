import React, {useEffect, useState} from "react";

export default function Block(props){

    const [styles, setStyles] = useState({});

    const [swap, setSwap] = useState();

    const textBlock =
        <div
            style={styles.textBlockStyle}
        >
            <b>
                <h1
                style={{
                    fontSize: "clamp(32px, 5vw, 64px)",
                }}
                >
                {props.title}
                </h1>
            </b>
            <h4
            style={{
                fontSize: "clamp(16px, 5vw, 32px)",
            }}
            >
            {props.description}
            </h4>
        </div>

    const imgBlock =
        <img 
            style={styles.imgBlockStyle}
            src={props.img}
            alt=""
        />


    useEffect(() => {
        const handleResize = () => {
            
            const newStyles = {
                textBlockStyle: {},
                imgStyle: {},
                overallStyle: {}, 
            }

            const margin =(props.leftText === true) ? 
                {marginRight: "20px"} : {marginLeft: "20px"}
            
            if(window.innerWidth > 1100){
                newStyles.overallStyle = 
                    {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    };
                newStyles.textBlockStyle = 
                    {
                        width: "50%",
                        ...margin
                    };
                newStyles.imgBlockStyle = 
                    {
                        width: "50%"
                    };
                setSwap(true)
            }else{
                newStyles.overallStyle = 
                    {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexDirection: "column"
                    };
                newStyles.textBlockStyle = 
                    {
                        textAlign: "center"
                    };
                newStyles.imgBlockStyle = {};
                setSwap(false)
            }

            setStyles(newStyles); 
        };
    
        handleResize(); // Set initial font size
        window.addEventListener("resize", handleResize);
    
        return () => window.removeEventListener("resize", handleResize);
        }, [props.leftText]);

    return (
        <div style={{
          fontFamily: "Instrument Serif",
          margin: "2% 8% 2% 8%",
        }}>
            <div style={styles.overallStyle}
            >   
                {
                    (swap === true) ?
                        (props.leftText === true) ?
                            (<>
                                {textBlock}
                                {imgBlock}
                            </>)
                            : 
                            (<>
                                {imgBlock}
                                {textBlock}
                            </>)
                        :
                        (
                            <>
                                {textBlock}
                                {imgBlock}
                            </>
                        )
                }
            </div>
        </div>
        
    );
}