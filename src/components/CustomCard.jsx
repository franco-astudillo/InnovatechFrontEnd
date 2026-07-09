import React from 'react';
import { globalStyles } from './theme';

const CustomCard = ({ children, title, style = {}, className = '' }) => {
  return (
    <div style={{ ...globalStyles.card, ...style }} className={className}>
      {title && <h4 style={globalStyles.cardTitle}>{title}</h4>}
      {children}
    </div>
  );

};

export default CustomCard;
