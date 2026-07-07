import React from 'react';
import { globalStyles } from './theme';

const CollapsibleCard = ({ title, children, isOpen, setIsOpen }) => {
  return (
    <div style={globalStyles.section}>
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          ...globalStyles.collapsibleHeader,
          ...(isOpen ? globalStyles.collapsibleHeaderActive : {})
        }}
      >
        <h3 style={{ margin: 0 }}>{title}</h3>
        <span style={globalStyles.collapsibleToggle}>{isOpen ? '▲ Contraer' : '▼ Expandir'}</span>
      </div>
      {isOpen && ( <div style={globalStyles.collapsibleContent}>{children}</div> )}
    </div>
  );
};

export default CollapsibleCard;