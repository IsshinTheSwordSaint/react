import React from "react";
import { useState } from "react";

const TextToggle = () => {

 const [isHello, setIsHello] = useState(true);
    return (
        <div>
            <p>{isHello ? "Hello" : "Goodbye"}</p>
            <button onClick={() => setIsHello(!isHello)}>
                Przełącz tekst
            </button>
        </div>
    );
}
export default TextToggle;