import React from 'react';

export function Spinner({ size = 'md', inline = false }) {
  return (
    <div className={`spinner-container ${inline ? 'spinner-inline' : 'spinner-center'}`}>
      <div className={`spinner spinner-${size}`}></div>
    </div>
  );
}
