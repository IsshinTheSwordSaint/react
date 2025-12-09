import React from "react";
import { useState } from "react";

const Buttons = ({ rozmiar = "medium", label="Sredni" }) => {

    const [size, setSize] = useState(rozmiar);
    const styles ={
        className: size === 'small' ? 'btn-sm' :
            size === 'medium' ? ''  :
                rozmiar === 'large' ? 'btn-lg'  : 'btn-lg', 
        height: size === 'small' ? '' :
            size === 'medium' ? '50px'  :
                size === 'large' ? '100px'  : '100px',
        width: size === 'small' ? '' :
            size === 'medium' ? '150px'  :
                size === 'large' ? '300px'  : '300px',
        backgroundColor: 'lightblue',
    };
    label = size === 'small' ? 'Maly' :
        size === 'medium' ? 'Sredni' :
            size === 'large' ? 'Duzy' : '';

    return (
        <>
        <button className={styles.className} style={styles}>Rozmiar: {label}</button>
        <br></br>
        <br></br>
        <button onClick={()=>setSize('small')}>Mały</button>
        <button onClick={()=>setSize('medium')}>Średni</button>
        <button onClick={()=>setSize('large')}>Duży</button>
        </>
    );
}
export default Buttons;