
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const VenueCard = ({ icon: Icon, title, description, className }) => {
  return (
    <Card className={cn("bg-card border-white/5 rounded-3xl overflow-hidden group transition-all duration-300 hover:border-primary/30", className)}>
      <CardContent className="p-10 flex flex-col items-center text-center h-full">
        <div className="w-20 h-20 rounded-full bg-background border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
          <Icon className="w-10 h-10 text-primary" />
        </div>
        <h3 className="text-2xl font-semibold mb-4">{title}</h3>
        <p className="text-muted-foreground text-lg leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
};

export default VenueCard;
