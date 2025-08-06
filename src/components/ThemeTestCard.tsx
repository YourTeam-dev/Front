import React from "react";

export function ThemeTestCard() {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-4xl shadow-lg bg-card border border-border">
      <h2 className="heading-2 mb-4 text-primary">Theme Test Card</h2>
      <div className="mb-4">
        <div className="mb-2 font-bold text-text-secondary">Colors:</div>
        <div className="flex gap-4 mb-2">
          <div className="w-16 h-16 rounded-lg bg-primary flex items-center justify-center text-white font-bold">Primary</div>
          <div className="w-16 h-16 rounded-lg bg-primary-dark flex items-center justify-center text-white font-bold">Dark</div>
          <div className="w-16 h-16 rounded-lg bg-success flex items-center justify-center text-white font-bold">Success</div>
        </div>
      </div>
      <div>
        <div className="mb-2 font-bold text-text-secondary">Fonts:</div>
        <div className="mb-1 font-sans text-lg text-primary">This is Open Sans (font-sans)</div>
        <div className="mb-1 font-roboto text-lg text-primary-dark">This is Roboto (font-roboto)</div>
      </div>
    </div>
  );
}