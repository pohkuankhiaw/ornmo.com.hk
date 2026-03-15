import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Building, Briefcase, Coffee, CheckCircle2, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/lib/utils';

const Partner = () => {
  return (
    <div className="pb-24">
      <Helmet>
        <title>Partner With Us - ORNMO</title>
        <meta name="description" content="Turn idle space into passive income with Ornmo." />
      </Helmet>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-24 pb-16 text-center">
        <div className="inline-block bg-ornmo-gold/20 text-ornmo-gold px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-6 border border-ornmo-gold/30">
          B2B VENUE PARTNERSHIPS
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Elevate Your Property.<br/>Zero Investment Required.</h1>
        <p className="text-xl text-ornmo-sage max-w-2xl mx-auto mb-10">
          Transform underutilized spaces into premium wellness amenities while generating a new passive revenue stream. We handle everything from installation to maintenance.
        </p>
        <Button asChild className="bg-ornmo-gold hover:bg-ornmo-gold-light text-ornmo-bg font-semibold rounded-full px-8 py-6 text-lg">
          <Link to={createPageUrl('/contact')}>Request a Site Assessment</Link>
        </Button>
      </section>

      {/* Venue Types */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">Spaces We Transform</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card className="bg-ornmo-card border-white/10 text-white hover:border-ornmo-gold/30 transition-colors">
            <CardContent className="pt-8 text-center space-y-4">
              <Building className="w-12 h-12 text-ornmo-gold mx-auto" />
              <h3 className="text-xl font-semibold">Residential Clubhouses</h3>
              <p className="text-ornmo-sage">Enhance tenant satisfaction and retention with a premium wellness amenity in your luxury apartment building.</p>
            </CardContent>
          </Card>
          <Card className="bg-ornmo-card border-white/10 text-white hover:border-ornmo-gold/30 transition-colors">
            <CardContent className="pt-8 text-center space-y-4">
              <Briefcase className="w-12 h-12 text-ornmo-gold mx-auto" />
              <h3 className="text-xl font-semibold">Corporate Offices</h3>
              <p className="text-ornmo-sage">Boost employee productivity and well-being by offering on-site recovery during the workday.</p>
            </CardContent>
          </Card>
          <Card className="bg-ornmo-card border-white/10 text-white hover:border-ornmo-gold/30 transition-colors">
            <CardContent className="pt-8 text-center space-y-4">
              <Coffee className="w-12 h-12 text-ornmo-gold mx-auto" />
              <h3 className="text-xl font-semibold">Hospitality & Lounges</h3>
              <p className="text-ornmo-sage">Provide travelers and guests with a much-needed respite in hotels, airport lounges, and premium waiting areas.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="bg-ornmo-card py-24 my-16 border-y border-white/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">A True Turnkey Solution</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 max-w-4xl mx-auto">
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-ornmo-bg border-2 border-ornmo-gold rounded-full flex items-center justify-center text-2xl font-bold text-ornmo-gold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold mb-2 text-white">Site Assessment</h3>
              <p className="text-sm text-ornmo-sage">We evaluate your space for optimal placement and foot traffic.</p>
            </div>
            <ArrowRight className="hidden md:block w-8 h-8 text-ornmo-gold/50" />
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-ornmo-bg border-2 border-ornmo-gold rounded-full flex items-center justify-center text-2xl font-bold text-ornmo-gold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold mb-2 text-white">White-Glove Installation</h3>
              <p className="text-sm text-ornmo-sage">Our team delivers and sets up the chairs with zero disruption.</p>
            </div>
            <ArrowRight className="hidden md:block w-8 h-8 text-ornmo-gold/50" />
            <div className="text-center flex-1">
              <div className="w-16 h-16 bg-ornmo-bg border-2 border-ornmo-gold rounded-full flex items-center justify-center text-2xl font-bold text-ornmo-gold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold mb-2 text-white">Passive Income</h3>
              <p className="text-sm text-ornmo-sage">You receive a percentage of all revenue generated, paid monthly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">Partnership Breakdown</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-ornmo-card p-8 rounded-2xl border border-ornmo-gold/30">
            <h3 className="text-2xl font-semibold mb-6 text-ornmo-gold">Ornmo Provides</h3>
            <ul className="space-y-4">
              {['Premium massage chairs', 'Delivery and installation', 'Payment processing system', 'Regular cleaning & maintenance', 'Customer support', 'Marketing materials', 'Monthly revenue share'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-ornmo-gold shrink-0" />
                  <span className="text-ornmo-sage">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-ornmo-bg p-8 rounded-2xl border border-white/10">
            <h3 className="text-2xl font-semibold mb-6 text-white">Venue Provides</h3>
            <ul className="space-y-4">
              {['3x4 ft of floor space per chair', 'Standard 110V electrical outlet', 'Wi-Fi or cellular reception'].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-white/50 shrink-0" />
                  <span className="text-ornmo-sage">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="bg-ornmo-card border border-white/10 rounded-3xl p-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-white">Ready to Elevate Your Space?</h2>
          <p className="text-ornmo-sage mb-8 max-w-xl mx-auto">
            Join the growing network of premium properties offering Ornmo to their residents, employees, and guests.
          </p>
          <Button asChild className="bg-ornmo-gold hover:bg-ornmo-gold-light text-ornmo-bg font-semibold rounded-full px-8 py-6 text-lg">
            <Link to={createPageUrl('/contact')}>Let's Start a Conversation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Partner;