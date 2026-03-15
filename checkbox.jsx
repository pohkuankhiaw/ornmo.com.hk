
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const ContactCard = ({ icon: Icon, title, subtitle, content, action }) => {
  return (
    <Card className="bg-card border-white/5 rounded-3xl transition-all duration-300 hover:border-primary/30">
      <CardContent className="p-6 flex flex-col items-center text-center h-full">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{subtitle}</p>
        <div className="mt-auto w-full">
          {content && <div className="text-base font-medium mb-3">{content}</div>}
          {action}
        </div>
      </CardContent>
    </Card>
  );
};

export default ContactCard;
