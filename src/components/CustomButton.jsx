import React from 'react';
import { globalStyles } from './theme';

const CustomButton = ({ 
  children, 
  onClick, 
  type = 'button', 
  variant = 'default', 
  disabled = false, 
  style = {} 
}) => {
  const variantStyles = {
    default: globalStyles.btn,
    edit: globalStyles.btnEdit,
    danger: globalStyles.btnDanger,
  };

  const selectedStyle = variantStyles[variant] || variantStyles.default;

  return (
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled} 
      style={{ ...selectedStyle, ...style }}
    >
      {children}
    </button>
  );
};

export default CustomButton;
