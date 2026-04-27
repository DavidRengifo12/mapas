import React from 'react';

interface CardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export default function Card({
  icon,
  title,
  description,
  className = '',
  children,
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl border border-border-light p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${className}`}
    >
      {icon && (
        <div className="mb-4 text-primary-red">{icon}</div>
      )}
      <h3 className="text-lg font-bold text-text-primary mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-secondary font-light leading-relaxed">
        {description}
      </p>
      {children}
    </div>
  );
}
