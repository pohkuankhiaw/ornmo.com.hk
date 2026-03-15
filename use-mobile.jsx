import React from 'react';
import { Helmet } from 'react-helmet';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScanLine, CreditCard, Wind, Activity, Thermometer, Maximize } from 'lucide-react';

const HowItWorks = () => {
  return (
    <div className="bg-[#1a3a3a] min-h-screen text-white">
      <Helmet>
        <title>How It Works - ORNMO</title>
        <meta name="description" content="Learn how easy it is to use Ornmo massage chairs." />
      </Helmet>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Georgia, serif' }}>Effortless Restoration</h1>
        <p className="text-xl text-[#a0a0a0] max-w-2xl mx-auto">Three simple steps to your daily reset. No apps to download, no accounts to create.</p>
      </section>

      {/* 3-Step Process */}
      <section className="container mx-auto px-4 py-16">
        <div className="relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-[#c9a961]/30 -translate-y-1/2 z-0"></div>
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {[
              { step: 1, title: 'Select Duration', desc: 'Choose between a quick 10-minute reset or a deep 20-minute recovery session.', icon: <Wind className="w-6 h-6" /> },
              { step: 2, title: 'Scan & Pay', desc: 'Scan the QR code on the armrest and pay securely with Apple Pay, Google Pay, or card.', icon: <ScanLine className="w-6 h-6" /> },
              { step: 3, title: 'Drift Away', desc: 'The chair automatically scans your body and begins your customized massage.', icon: <CreditCard className="w-6 h-6" /> }
            ].map((item) => (
              <div key={item.step} className="bg-[#132a2a] p-8 rounded-2xl border border-white/10 text-center relative">
                <div className="w-12 h-12 bg-[#c9a961] text-[#1a3a3a] rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-6 shadow-lg">
                  {item.step}
                </div>
                <div className="flex justify-center mb-4 text-[#c9a961]">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-[#a0a0a0]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beneath the Surface */}
      <section className="bg-[#132a2a] py-24 mt-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ fontFamily: 'Georgia, serif' }}>Beneath the Surface</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-6 flex gap-4">
                <Activity className="w-8 h-8 text-[#c9a961] shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Zero-Gravity Recline</h3>
                  <p className="text-[#a0a0a0]">Elevates your legs above your heart, reducing spinal compression and enhancing blood flow.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-6 flex gap-4">
                <Maximize className="w-8 h-8 text-[#c9a961] shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">SL-Track Mapping</h3>
                  <p className="text-[#a0a0a0]">Rollers follow the natural curve of your spine from your neck down to your glutes.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-6 flex gap-4">
                <Thermometer className="w-8 h-8 text-[#c9a961] shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Targeted Heat Therapy</h3>
                  <p className="text-[#a0a0a0]">Soothing lumbar heat loosens tight muscles and prepares them for deeper tissue work.</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-6 flex gap-4">
                <Wind className="w-8 h-8 text-[#c9a961] shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Dynamic Air Compression</h3>
                  <p className="text-[#a0a0a0]">Airbags rhythmically inflate and deflate to massage arms, calves, and feet.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-24 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-12" style={{ fontFamily: 'Georgia, serif' }}>Frequently Asked Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1" className="border-white/10">
            <AccordionTrigger className="text-lg hover:text-[#c9a961]">Do I need to download an app?</AccordionTrigger>
            <AccordionContent className="text-[#a0a0a0] text-base">
              No. We believe in frictionless experiences. Simply scan the QR code with your phone's camera and pay via your mobile browser.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="border-white/10">
            <AccordionTrigger className="text-lg hover:text-[#c9a961]">How are the chairs cleaned?</AccordionTrigger>
            <AccordionContent className="text-[#a0a0a0] text-base">
              Our chairs are constructed with antimicrobial synthetic leather. They are professionally cleaned and sanitized regularly by our local service teams.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3" className="border-white/10">
            <AccordionTrigger className="text-lg hover:text-[#c9a961]">Is there a weight or height limit?</AccordionTrigger>
            <AccordionContent className="text-[#a0a0a0] text-base">
              Our chairs comfortably accommodate users from 5'0" to 6'4" and support up to 285 lbs. The auto-scan feature adjusts to your specific dimensions.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
};

export default HowItWorks;