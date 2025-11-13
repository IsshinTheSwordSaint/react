import React from "react";
import { useState } from "react";

const Squarestyle = {
  width: "100px",
  height: "100px",
    backgroundColor: "blue",
    margin: "10px",
    display: "inline-block",
    cursor: "pointer",
};
function randomColor(){
    return(Math.floor(Math.random()*16777215).toString(16));
} 

const Restyle = () => {

 const [color, setColor] = useState("#00c3ffff");
    return (
        <div>
            <div
                onClick={() => setColor(randomColor())}
            ></div>
        </div>
    );
};
export default Restyle ;