 import { Children, useState } from "react"; 
import PropTypes from 'prop-types';
import { type } from "@testing-library/user-event/dist/type";
 

const Alert = ({ onClose, type='primary',message=type }) => { 

    return ( 

        <div className={`alert alert-${type} alert-dismissible`.trim()}> 
            To jest typ {message}!
        </div> 

    ); 

};

Alert.propTypes = {
    type: PropTypes.oneOf(["primary", "secondary", "success", "danger", "warning", "info", "light", "dark"]),
}

const Alert2 = () => { 

    const [alertVisible, setAlertVisible] = useState(false);
    const handleClose = () => {
        setAlertVisible(false);
    }
    
    const handleShow = () => {
        setAlertVisible(true);
        setTimeout(() => {
            setAlertVisible(false);
        }, 3000);
    }

     

    return ( 

        <div> 

            {alertVisible && <Alert  onClose={() => handleClose()} />} 

            <button className="btn btn-primary" onClick={() => handleShow()}> 

                Pokaż Alert 

            </button> 

        </div> 

    ); 

}; 

export default Alert2;