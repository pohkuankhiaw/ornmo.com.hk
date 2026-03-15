import React from 'react';
import { Helmet } from 'react-helmet';
import { Mail, MessageCircle, MapPin, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Contact = () => {
  return (
    <div className="py-24">
      <Helmet>
        <title>Contact Us - ORNMO</title>
        <meta name="description" content="Get in touch with Ornmo for partnership enquiries and support." />
      </Helmet>

      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">Start the Conversation</h1>
          <p className="text-xl text-ornmo-sage">
            Whether you're interested in bringing Ornmo to your building or need support with an existing installation, our team is here to help.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Card className="bg-ornmo-gold/10 border-ornmo-gold/20 hover:border-ornmo-gold/40 transition-colors">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-ornmo-gold/20 flex items-center justify-center mb-6">
                <Mail className="w-8 h-8 text-ornmo-gold" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Email Us</h3>
              <p className="text-ornmo-sage mb-4">For general inquiries and support</p>
              <a href="mailto:hello@ornmo.co" className="text-ornmo-gold hover:text-ornmo-gold-light font-medium text-lg">
                hello@ornmo.co
              </a>
            </CardContent>
          </Card>

          <Card className="bg-ornmo-gold/10 border-ornmo-gold/20 hover:border-ornmo-gold/40 transition-colors">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-ornmo-gold/20 flex items-center justify-center mb-6">
                <MessageCircle className="w-8 h-8 text-ornmo-gold" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">WhatsApp</h3>
              <p className="text-ornmo-sage mb-4">For partnership enquiries</p>
              <a href="https://wa.me/85257077297" target="_blank" rel="noopener noreferrer" className="text-ornmo-gold hover:text-ornmo-gold-light font-medium text-lg">
                +852 5707 7297
              </a>
            </CardContent>
          </Card>

          <Card className="bg-ornmo-gold/10 border-ornmo-gold/20 hover:border-ornmo-gold/40 transition-colors">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-ornmo-gold/20 flex items-center justify-center mb-6">
                <MapPin className="w-8 h-8 text-ornmo-gold" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Headquarters</h3>
              <p className="text-ornmo-sage mb-4">Visit us at our main office</p>
              <p className="text-white font-medium">
                Cyberport, Telegraph Bay<br />
                Hong Kong SAR
              </p>
            </CardContent>
          </Card>

          <Card className="bg-ornmo-gold/10 border-ornmo-gold/20 hover:border-ornmo-gold/40 transition-colors">
            <CardContent className="p-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-ornmo-gold/20 flex items-center justify-center mb-6">
                <Clock className="w-8 h-8 text-ornmo-gold" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">Business Hours</h3>
              <p className="text-ornmo-sage mb-4">When we're available</p>
              <div className="text-white font-medium space-y-1">
                <p>Mon-Fri: 9AM - 6PM</p>
                <p className="text-ornmo-gold text-sm mt-2">24/7 Technical Support</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Contact;