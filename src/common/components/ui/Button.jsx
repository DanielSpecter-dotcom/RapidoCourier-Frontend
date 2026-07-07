import React from 'react';
import { Spinner } from './Spinner';

export function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  onClick,
  ...props
}) {
  const isDisabled = disabled || isLoading;

  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${isLoading ? 'btn-loading' : ''}`}
      disabled={isDisabled}
      onClick={onClick}
      {...props}
    >
      {isLoading && <Spinner size="sm" inline />}
      <span className="btn-content">{children}</span>
    </button>
  );
}
