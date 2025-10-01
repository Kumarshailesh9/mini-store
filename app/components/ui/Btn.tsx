"use client";

import { ReactNode } from "react";

type BtnProps = {
  label: string |  ReactNode;
  onClick?: () => void;
  className?: string; 
};

const Btn = ({ label, onClick, className }: BtnProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded ${className}`}
    >
      {label}
    </button>
  );
};

export default Btn;
