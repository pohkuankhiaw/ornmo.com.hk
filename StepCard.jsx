
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Building, Briefcase, Coffee, Check, ChevronRight } from 'lucide-react';

const PartnerPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background pb-20"
    >
      <Helmet>
        <title>Partner With Us | ORNMO</title>
        <meta name="description" content="Turn idle space into passive income with Ornmo." />
      </Helmet>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center px-4 py-1.5 rounded-full border border-primary/30 text-primary text-sm font-bold tracking-wider uppercase mb-8"
          >
            B2B VENUE PARTNERSHIPS
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]"
          >
            Elevate Your Property.<br />
            Zero Investment Required.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Transform underutilized alcoves into revenue-generating wellness hubs that delight residents, employees, or guests.
          </motion.p>
        </div>
      </section>

      {/* Spaces We Transform */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Building,
              title: "Residential Clubhouses",
              description: "Enhance tenant satisfaction and retention with a premium wellness amenity in your luxury apartment building."
            },
            {
              icon: Briefcase,
              title: "Corporate Offices",
              description: "Boost employee productivity and well-being by offering on-site recovery during the workday."
            },
            {
              icon: Coffee,
              title: "Hospitality & Lounges",
              description: "Provide travelers and guests with a much-needed respite in hotels, airport lounges, and premium waiting areas."
            }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-white/5 rounded-2xl p-8 flex flex-col items-start text-left hover:border-primary/20 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* A True Turnkey Solution */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-16">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            A True Turnkey Solution
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We handle the heavy lifting. You simply provide the space and power, and we share the revenue generated from day one.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-8 left-[16%] right-[16%] h-[1px] bg-white/10 z-0" />
          
          {[
            {
              step: "1",
              title: "Site Assessment",
              description: "We evaluate your floor plan to find the optimal, quiet placement that requires only a standard wall outlet."
            },
            {
              step: "2",
              title: "White-Glove Installation",
              description: "Our logistics team delivers and calibrates the equipment during off-hours to prevent disruption."
            },
            {
              step: "3",
              title: "Passive Income",
              description: "Receive automated quarterly payouts and usage reports while we handle 100% of maintenance and support."
            }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-primary/20 ring-8 ring-background">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-base leading-relaxed max-w-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partnership Breakdown */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-white/5 rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-primary/10 px-8 py-6 border-b border-white/5 flex items-center justify-center md:justify-start">
            <h2 className="text-2xl font-bold text-primary tracking-wide">Partnership Breakdown</h2>
          </div>
          
          <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Left Column */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-primary tracking-wider uppercase mb-6">
                ORNMO PROVIDES
              </h3>
              <ul className="space-y-4">
                {[
                  "Chair procurement & installation",
                  "Routine maintenance & repairs",
                  "Payment gateway fees & server hosting",
                  "$10M Third-party liability insurance"
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-base">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-muted-foreground tracking-wider uppercase mb-6">
                VENUE PROVIDES
              </h3>
              <ul className="space-y-4">
                {[
                  "~1.5 sqm of quiet floor space",
                  "Standard 13A power outlet",
                  "Day-to-day visual checks/wipedowns"
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground text-base">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
};

export default PartnerPage;
