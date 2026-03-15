
import React from 'react';

const StepCard = ({ number, title, description, icon: Icon, isReversed }) => {
  return (
    <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}>
      <div className="flex-1 w-full">
        <div className="bg-card border border-white/5 rounded-3xl p-10 aspect-square flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Icon className="w-24 h-24 text-primary/20 mb-6 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute top-8 left-8 text-6xl font-bold text-white/5">{number}</div>
        </div>
      </div>
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-xl mb-2">
          {number}
        </div>
        <h3 className="text-3xl font-bold">{title}</h3>
        <p className="text-xl text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default StepCard;
