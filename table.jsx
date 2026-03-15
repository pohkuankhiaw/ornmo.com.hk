
import React from 'react';
import { AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';

const FAQItem = ({ value, question, answer }) => {
  return (
    <AccordionItem value={value} className="border-white/10 px-2">
      <AccordionTrigger className="text-xl font-medium hover:text-primary py-6 text-left">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-lg text-muted-foreground leading-relaxed pb-6">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
};

export default FAQItem;
