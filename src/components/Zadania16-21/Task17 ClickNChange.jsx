import React from "react";
import { useState} from "react";

function randomColor(){
    return'#' + (Math.floor(Math.random()*16777215).toString(16));
} 

const ClickNChange = () => {
    const [color, setColor] = useState(randomColor());
    const changeColor = () => {
        setColor(randomColor());
        document.body.style.backgroundColor = color;
    }
    return (
        <>
            <button onClick={changeColor}>Kliknij przycisk, aby zmienić kolor tła</button> 
        </>
    );
};
export default ClickNChange ;

    