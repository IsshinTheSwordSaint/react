import React from "react"
import { useState } from "react";
 
const ToggleText = () => {  
 
    const [isPolish, setPolish] = useState(true);
    return (
        <div>
            <p> { isPolish ? "Witaj Świecie" : "Hello world!"} </p>
            <button onClick={() => setPolish(!isPolish)}>Przełącz</button>
        </div>
    );
};
 
export default ToggleText;