
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Clock, QrCode, Smile, Moon, Waves as Waveform, Flame, Wind } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const HowItWorksPage = () => {
  const steps = [
    {
      number: "1",
      icon: Clock,
      title: "Select Duration",
      description: "Choose between 15, 30, or 45-minute sessions directly via the chair's intuitive digital display."
    },
    {
      number: "2",
      icon: QrCode,
      title: "Scan & Pay",
      description: "Point your camera at the armrest QR code. Securely check out via FPS, PayMe, or Alipay."
    },
    {
      number: "3",
      icon: Smile,
      title: "Drift Away",
      description: "The chair auto-reclines into zero-gravity, scans your physiology, and begins your tailored therapy sequence."
    }
  ];

  const features = [
    {
      icon: Moon,
      title: "Zero-Gravity Recline",
      description: "Elevates your legs above your heart to minimize spinal compression, reducing strain on the lower back and enhancing circulation."
    },
    {
      icon: Waveform,
      title: "SL-Track Mapping",
      description: "A continuous 135cm roller track that follows the natural curvature of your spine, extending from the neck all the way down to the glutes."
    },
    {
      icon: Flame,
      title: "Targeted Heat Therapy",
      description: "Carbon fiber heating elements softly warm the lumbar region, melting muscle tension and preparing tissue for a deeper massage."
    },
    {
      icon: Wind,
      title: "Dynamic Air Compression",
      description: "Dozens of synchronized airbags rhythmically inflate and deflate around the shoulders, arms, calves, and feet to stimulate lymphatic flow."
    }
  ];

  const faqs = [
    {
      question: "Do I need to download an app to use the chair?",
      answer: "No. We've designed Ornmo to be completely frictionless. Simply scan the QR code with your standard smartphone camera to access the web-based payment gateway."
    },
    {
      question: "How are the chairs cleaned?",
      answer: "Chairs are manufactured with anti-microbial synthetic leather. Our local venue partners perform daily surface sanitization, and our technical team conducts deep-cleaning and maintenance bi-weekly."
    },
    {
      question: "Is there a weight or height limit?",
      answer: "The smart body-scanning technology adapts to users ranging from 150cm to 190cm (4'11\" to 6'3\"). The maximum weight capacity is 120kg (265 lbs)."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background pb-32"
    >
      <Helmet>
        <title>How It Works | ORNMO</title>
        <meta name="description" content="Engineered for immediate relief. No downloads, no accounts, no waiting." />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 md:mb-8 leading-tight"
          >
            Effortless Restoration
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Engineered for immediate relief. No downloads, no accounts, no waiting. Just pure, uninterrupted relaxation on your schedule.
          </motion.p>
        </div>
      </section>

      {/* Three Steps Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl pt-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
          
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-white/10 z-0" />

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              {/* Circular Icon Container */}
              <div className="w-24 h-24 rounded-full bg-card border border-white/10 flex items-center justify-center relative mb-8 shadow-xl transition-transform duration-300 group-hover:-translate-y-2 group-hover:border-primary/30 group-hover:shadow-primary/10">
                <step.icon className="w-10 h-10 text-white transition-colors duration-300 group-hover:text-primary" strokeWidth={1.5} />
                
                {/* Numbered Badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shadow-lg ring-4 ring-background">
                  {step.number}
                </div>
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Beneath the Surface Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl pt-24 pb-24">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            Beneath the Surface
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-normal"
          >
            Commercial-grade hardware designed for a clinical-level experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-white/5 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-primary" strokeWidth={2} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl pt-12 pb-24">
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-white/5 rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left text-lg font-bold text-white hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default HowItWorksPage;
