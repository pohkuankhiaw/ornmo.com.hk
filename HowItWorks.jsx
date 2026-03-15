
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Home, CreditCard, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FeatureCard from '@/components/FeatureCard.jsx';

const HomePage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="pb-20"
    >
      <Helmet>
        <title>ORNMO | Sanctuary in the Heart of the City</title>
        <meta name="description" content="Professional-grade shared massage chairs for urban spaces." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(194,166,118,0.05),transparent_50%)] pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold leading-[1.1] text-white"
            >
              Sanctuary in the <br className="hidden md:block" />
              <span className="text-primary">Heart of the City.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
            >
              Ornmo places professional-grade shared massage chairs in the buildings where people already live, work, and stay.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <Button asChild size="lg" className="rounded-full px-8 py-6 text-base w-full sm:w-auto">
                <Link to="/how-it-works" className="flex items-center gap-2">
                  How It Works <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 py-6 text-base w-full sm:w-auto border-white/20 hover:bg-white/5">
                <Link to="/partner">Bring Ornmo to Your Building</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            "https://horizons-cdn.hostinger.com/0f3884df-c516-4863-a168-cb3fe2fb6986/c063ea8fb74eec4196dad173e8845602.png",
            "https://horizons-cdn.hostinger.com/0f3884df-c516-4863-a168-cb3fe2fb6986/48281d56c1ad4a5f971ff33c598d5eca.png",
            "https://horizons-cdn.hostinger.com/0f3884df-c516-4863-a168-cb3fe2fb6986/2343ba02b9c6138c8c5ab9e0f06cb99a.png"
          ].map((src, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/5] group"
            >
              <img src={src} alt={`Ornmo massage chair environment ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              
              {/* Layer 1: Solid tint overlay */}
              <div className="absolute inset-0 bg-[#0A1C17]/25 z-10 pointer-events-none transition-opacity duration-500 group-hover:opacity-80" />
              
              {/* Layer 2: Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A1C17]/70 z-20 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* What Makes This Different */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Makes This Different</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Designed for modern spaces, built for effortless use.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FeatureCard 
            icon={Home}
            title="No Space Required"
            description="A full-sized premium massage chair demands roughly 2 square metres and costs upward of HK$30,000 to own. Most city apartments simply can't accommodate that. Ornmo places the chair in a shared common area—a lobby, wellness nook, or clubhouse—so every resident or employee in the building gets access without any individual giving up space or budget."
          />
          <FeatureCard 
            icon={CreditCard}
            title="No App. No Account. No Wait."
            description="The chair displays a QR code on its armrest screen. Scan it with your phone's camera, choose a session length, pay via Apple Pay, Google Pay, FPS, or Alipay, and the chair starts immediately. There's no app to download, no membership to sign up for, and no queue to join. The entire process takes under 30 seconds."
          />
          <FeatureCard 
            icon={Cpu}
            title="A Chair That Fits You"
            description="Before each session begins, the chair performs a brief body scan using shoulder-width sensors and roller positioning to map your spine length and back curvature. It then adjusts the roller depth, airbag pressure, and heat intensity accordingly—so the same chair works equally well for someone 155cm tall and someone 190cm, without any manual configuration."
          />
        </div>
      </section>

      {/* The Problem We're Solving */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The Problem We're Solving</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dense urban living creates a specific kind of stress—and a specific kind of constraint on how you address it.
            </p>
          </div>
          
          <div className="space-y-4 md:space-y-6">
            {[
              {
                title: "The urban wellness gap",
                desc: "Cities like Hong Kong have among the highest density of wellness spas per capita, yet access remains expensive and inconvenient. A standard 60-minute massage at a mid-range parlour costs HK$400–600 and requires booking in advance, travelling to the venue, and blocking out almost two hours of your day. For most working adults, that's a once-a-month luxury at best."
              },
              {
                title: "What micro-recovery looks like",
                desc: "Research consistently shows that even 15–20 minutes of full-body decompression—lowered heart rate, reduced muscle tension, parasympathetic activation—is enough to measurably shift stress levels and improve focus for the hours that follow. Ornmo is designed around this window: long enough to matter, short enough to fit into any day."
              },
              {
                title: "Where we fit in your building",
                desc: "We work with property managers and facilities teams to identify underutilised corners—an alcove near the gym, a quiet end of the lobby, a spare room in the wellness floor. The chair requires only a standard 13A wall socket and roughly 1.5 sqm of floor space. Installation is handled entirely by our team, typically during off-hours to avoid any disruption."
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-white/5 rounded-xl p-6 md:p-8"
              >
                <h3 className="text-lg md:text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-[#A8C2B8] text-base leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default HomePage;
