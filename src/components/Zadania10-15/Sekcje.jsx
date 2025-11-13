import React, { use } from 'react';
import { useState } from 'react';

export const Sections = () => {

    const [visibleSection, setVisibleSection] = useState(null);

    function handleClick(sectionNumber) { 
        setVisibleSection(sectionNumber); 
    }
    return ( 
        <>   
            <h1>Ciekawostki o borsukach</h1> 
            <button onClick={() => handleClick(1)}>1</button> 
            <button onClick={() => handleClick(2)}>2</button> 
            <button onClick={() => handleClick(3)}>3</button> 

            <section style={{ display: visibleSection === 1 ? 'block' : 'none' }}> 
                <h2>Ciekawostka 1</h2> 
                <p>Borsuki to ssaki z rodziny łasicowatych.</p> 
            </section> 
            <section style={{ display: visibleSection === 2 ? 'block' : 'none' }}> 
                <h2>Ciekawostka 2</h2> 
                <p>Ich dieta obejmuje owady i rośliny.</p> 
            </section> 
            <section style={{ display: visibleSection === 3 ? 'block' : 'none' }}> 
                <h2>Ciekawostka 3</h2> 
                <p>Borsuki są aktywne nocą.</p> 
            </section> 
        </> 
    ); 
} 
export default Sections;