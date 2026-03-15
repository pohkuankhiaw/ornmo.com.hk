
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const FeatureCard = ({ icon: Icon, title, description, className }) => {
  return (
    <Card className={cn("bg-card border-white/5 rounded-3xl overflow-hidden transition-all duration-300 hover:border-primary/30 hover:-translate-y-1", className)}>
      <CardContent className="p-6 h-full flex flex-col">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-base leading-relaxed mt-auto">{description}</p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
