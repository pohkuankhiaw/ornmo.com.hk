import React from 'react';
import { Helmet } from 'react-helmet';
import { Leaf, Users, Zap, Recycle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <div className="bg-[#1a3a3a] min-h-screen text-white">
      <Helmet>
        <title>Our Story - ORNMO</title>
        <meta name="description" content="The philosophy and origin behind Ornmo." />
      </Helmet>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Georgia, serif' }}>Redefining Urban Rest</h1>
        <p className="text-xl text-[#a0a0a0] max-w-2xl mx-auto">We believe that high-quality physical recovery shouldn't be a luxury reserved for spa days.</p>
      </section>

      {/* Origin Story */}
      <section className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/3 flex justify-center">
            <div className="w-48 h-48 rounded-full bg-[#132a2a] border-2 border-[#c9a961]/30 flex items-center justify-center">
              <Leaf className="w-24 h-24 text-[#c9a961]" />
            </div>
          </div>
          <div className="md:w-2/3 space-y-6 text-lg text-[#a0a0a0] leading-relaxed">
            <p>
              Ornmo was born from a simple observation: modern urban life is physically demanding, yet the tools for recovery are often inaccessible, expensive, or time-consuming.
            </p>
            <p>
              We noticed that people spend hours hunched over desks, commuting on crowded trains, or walking city blocks, but rarely take a moment to reset their posture and relieve muscle tension.
            </p>
            <p>
              By placing premium massage chairs in the spaces where people already spend their time—residential buildings, corporate offices, and premium lounges—we're making physical wellness a seamless part of the daily routine.
            </p>
          </div>
        </div>
      </section>

      {/* Our Core Philosophy */}
      <section className="bg-[#132a2a] py-24 mt-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ fontFamily: 'Georgia, serif' }}>Our Core Philosophy</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-8 text-center space-y-4">
                <Users className="w-12 h-12 text-[#c9a961] mx-auto" />
                <h3 className="text-xl font-semibold">Democratic Wellness</h3>
                <p className="text-[#a0a0a0]">Premium recovery should be accessible to everyone, not just those with the time and budget for regular spa visits.</p>
              </CardContent>
            </Card>
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-8 text-center space-y-4">
                <Zap className="w-12 h-12 text-[#c9a961] mx-auto" />
                <h3 className="text-xl font-semibold">Invisible Complexity</h3>
                <p className="text-[#a0a0a0]">The technology behind our chairs is highly advanced, but the user experience is incredibly simple and intuitive.</p>
              </CardContent>
            </Card>
            <Card className="bg-[#1a3a3a] border-white/10 text-white">
              <CardContent className="pt-8 text-center space-y-4">
                <Recycle className="w-12 h-12 text-[#c9a961] mx-auto" />
                <h3 className="text-xl font-semibold">Sustainable Operation</h3>
                <p className="text-[#a0a0a0]">Our shared model maximizes the utility of premium hardware, reducing waste while serving entire communities.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;