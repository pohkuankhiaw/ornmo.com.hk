
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const ContactPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background pb-24"
    >
      <Helmet>
        <title>Contact Us | ORNMO</title>
        <meta name="description" content="Get in touch with Ornmo for partnership enquiries and support." />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-28 md:pt-32 pb-16 md:pb-20 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold text-white mb-6 md:mb-8 leading-tight"
          >
            Start the Conversation
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Whether you're looking to partner or just say hello — our team in Hong Kong is ready.
          </motion.p>
        </div>
      </section>

      {/* Contact Cards Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-6">
        {/* Card 1: Email */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-card border-white/5 rounded-2xl p-6 md:p-8 shadow-lg flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-primary tracking-wider uppercase mb-2">Email Us</h2>
              <a href="mailto:hello@ornmo.co" className="text-xl md:text-2xl font-medium text-white hover:text-primary transition-colors duration-200">
                hello@ornmo.co
              </a>
            </div>
          </Card>
        </motion.div>

        {/* Card 2: WhatsApp */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="bg-card border-white/5 rounded-2xl p-6 md:p-8 shadow-lg flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="flex flex-col md:flex-row md:items-center gap-6 flex-1">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6 text-primary" />
              </div>
              <div className="max-w-md">
                <h2 className="text-sm font-bold text-primary tracking-wider uppercase mb-2">Partnership Enquiries</h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Interested in bringing Ornmo to your building? Chat with us directly on WhatsApp — no forms, no waiting.
                </p>
              </div>
            </div>
            <div className="shrink-0 mt-4 md:mt-0">
              <Button className="w-full md:w-auto bg-primary text-primary-foreground hover:brightness-110 rounded-full px-8 py-6 font-semibold transition-all duration-300 active:scale-[0.98] flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                CHAT ON WHATSAPP
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Card 3: Business Hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="bg-card border-white/5 rounded-2xl p-6 md:p-8 shadow-lg flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-primary tracking-wider uppercase mb-2">Business Hours</h2>
              <p className="text-xl font-bold text-white mb-1">Mon – Fri: 9:00 AM – 6:00 PM</p>
              <p className="text-base text-muted-foreground">Technical support operates 24/7</p>
            </div>
          </Card>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default ContactPage;
