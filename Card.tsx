
import React from 'react';

// Fix: Added optional onClick handler to CardProps to make the component clickable.
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-[#1A1A2E]/50 backdrop-blur-sm border border-white/10 rounded-lg p-6 shadow-lg transition-all duration-300 hover:border-white/20 hover:shadow-xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;