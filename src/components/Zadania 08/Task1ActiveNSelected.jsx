import React from "react";
import { useState } from "react";

const App2 = () => {
const defaultMessage = "Brak pozycji do wyświetlenia";
let select = null;
const List = ({ items, onSelectedItem }) => { 
    const [selectedItem, setSelectedItem] = useState(null);
        const Consol = (item) => {
            console.log("Wybrano: ", item);
        }
        const Select = (item) => {
            setSelectedItem(item);
            className= {item === selectedItem ? 'active' : ''}
        }
        const All = (item) => {
            Consol(item);
            Select(item);
        }
    return (
        <>
            <h2>Miasta</h2>
            {items.length > 0 ? (
                <ul>
                    {items.map((item, index) => (
                        <li onClick={() => All(item)
                        } 
                        key={index}>{item}</li>
                    ))}
                </ul>
            ) : (<p>{defaultMessage}</p>)
            }
            
        </>
    );

}
return (
    <>    
         <List heading="Miasta" items={['Nowy Jork', 'Londyn', 'Paryż']}/>
         <List heading="Imiona" items={[]}/>
    </>
    );
}
export default App2;