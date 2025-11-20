import React from "react";
import { useState} from "react";


const ThreeColors = () => {
    const [colors, setColor] = useState(['red', 'green', 'blue']);
    return (
        <>
            <button style={{color: colors}} onClick={() => setColor('red')}>Czerwony</button>
            <button style={{color: colors}} onClick={() => setColor('green')}>Zielony</button>
            <button style={{color: colors}} onClick={() => setColor('blue')}>Niebieski</button> 
        </>
    )
}
export default ThreeColors;