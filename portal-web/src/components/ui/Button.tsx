'use client';

import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  onClick,
  className = '',
  icon,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-bold rounded-lg transition-all duration-300 cursor-pointer';

  const variantStyles = {
    primary:
      'bg-primary-red text-white hover:bg-primary-red-dark shadow-md hover:shadow-lg',
    secondary:
      'bg-text-primary text-white hover:bg-gray-800 shadow-md hover:shadow-lg',
    ghost:
      'bg-transparent text-primary-red border border-primary-red hover:bg-primary-red-light',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
        {icon && <span className="ml-1">{icon}</span>}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
      {icon && <span className="ml-1">{icon}</span>}
    </button>
  );
}
