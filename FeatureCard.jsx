
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Leaf, Users, Zap, Recycle } from 'lucide-react';
import FeatureCard from '@/components/FeatureCard.jsx';

const AboutPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="pb-32"
    >
      <Helmet>
        <title>Our Story | ORNMO</title>
        <meta name="description" content="The philosophy and origin behind Ornmo." />
      </Helmet>

      {/* Hero */}
      <section className="pt-32 pb-20 text-center px-4">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8">Redefining Urban Rest</h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          We believe that high-quality physical recovery shouldn't be a luxury reserved for spa days.
        </p>
      </section>

      {/* Origin Story */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-20">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-3/5 space-y-8 text-xl text-muted-foreground leading-relaxed">
            <p>
              Ornmo was born from a simple observation: modern urban life is physically demanding, yet the tools for recovery are often inaccessible, expensive, or time-consuming.
            </p>
            <p>
              We noticed that people spend hours hunched over desks, commuting on crowded trains, or walking city blocks, but rarely take a moment to reset their posture and relieve muscle tension.
            </p>
            <p className="text-foreground font-medium">
              By placing premium massage chairs in the spaces where people already spend their time—residential buildings, corporate offices, and premium lounges—we're making physical wellness a seamless part of the daily routine.
            </p>
          </div>
          <div className="lg:w-2/5 flex justify-center">
            <div className="w-64 h-64 rounded-full bg-card border border-white/10 flex items-center justify-center relative">
              <div className="absolute inset-0 rounded-full bg-primary/5 animate-pulse" />
              <Leaf className="w-32 h-32 text-primary relative z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy */}
      <section className="bg-card py-32 border-y border-white/5 mt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">Our Core Philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Users}
              title="Democratic Wellness"
              description="Premium recovery should be accessible to everyone, not just those with the time and budget for regular spa visits. We bring the spa to the city."
            />
            <FeatureCard 
              icon={Zap}
              title="Invisible Complexity"
              description="The technology behind our chairs is highly advanced, but the user experience is incredibly simple and intuitive. No manuals required."
            />
            <FeatureCard 
              icon={Recycle}
              title="Sustainable Operation"
              description="Our shared model maximizes the utility of premium hardware, reducing waste while serving entire communities efficiently."
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default AboutPage;
