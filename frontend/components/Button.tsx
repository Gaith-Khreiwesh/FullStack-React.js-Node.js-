import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export default function Button({ label, ...props }: ButtonProps) {
  return (
    <button style={{ padding: '0.5rem 1rem', cursor: 'pointer' }} {...props}>
      {label}
    </button>
  );
}
