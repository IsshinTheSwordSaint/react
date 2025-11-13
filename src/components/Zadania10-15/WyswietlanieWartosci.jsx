import { useState } from 'react';
import React from 'react';

const ValueSelector = () => { 

    const [selectedValue, setSelectedValue] = useState("");
    
    return ( 
        <>   
            <select value={selectedValue} onChange={(e) => setSelectedValue(e.target.value)}>
                <option disabled selected value>Wybierz opcję</option> 
                <option value="A">Opcja A</option> 
                <option value="B">Opcja B</option> 
                <option value="C">Opcja C</option> 
            </select> 
            <h1>{selectedValue}</h1> 
        </> 
    ); 
} 
export default ValueSelector;