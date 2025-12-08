import React from 'react';
import PropTypes from 'prop-types';

const Card = ({ children, className = "" }) => {
    return (
        <div className={`card ${className}`.trim()}
        style={{
            backgroundColor:"green",
            color:"pink",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "5px solid #2222ff"
        }}>
            {children}
        </div>
    );
};

Card.propTypes = {
    children: PropTypes.node,
    header: PropTypes.string,
    className: PropTypes.string
};

export default Card;