import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Layout } from '@/components/layout/Layout';
import { useToast } from '@/hooks/use-toast';

const offices = [
  {
    country: 'Ukraine (HQ)',
    flag: '🇺🇦',
    city: 'Odesa',
    address: 'Lerus Training Center, Odesa, Ukraine',
    phone: '+380 48 787 87 87',
    email: 'ukraine@lerus.com',
    hours: 'Mon-Fri: 9:00 - 18:00',
  },
  {
    country: 'Singapore',
    flag: '🇸🇬',
    city: 'Singapore',
    address: 'Lerus Training Center, Singapore',
    phone: '+65 6XXX XXXX',
    email: 'singapore@lerus.com',
    hours: 'Mon-Fri: 9:00 - 18:00',
  },
  {
    country: 'Malaysia',
    flag: '🇲🇾',
    city: 'Kuala Lumpur',
    address: 'Lerus Training Center, Malaysia',
    phone: '+60 3 XXXX XXXX',
    email: 'malaysia@lerus.com',
    hours: 'Mon-Fri: 9:00 - 18:00',
  },
  {
    country: 'Bulgaria',
    flag: '🇧🇬',
    city: 'Varna',
    address: 'Lerus Training Center, Varna',
    phone: '+359 XX XXX XXXX',
    email: 'bulgaria@lerus.com',
    hours: 'Mon-Fri: 9:00 - 18:00',
  },
];

const Contacts = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message sent!',
      description: 'Thank you for contacting us. We will get back to you soon.',
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(185,75%,42%)_0%,transparent_50%)]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-white/80">
              Get in touch with our team for course inquiries, bookings, 
              or any questions about our training programs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">
                Send us a message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-12"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="h-12"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" className="w-full btn-hero h-14 text-lg">
                  <span className="flex items-center gap-2">
                    <Send className="h-5 w-5" />
                    Send Message
                  </span>
                </Button>
              </form>
            </div>

            {/* Office Locations */}
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">
                Our Offices
              </h2>
              <div className="space-y-6">
                {offices.map((office) => (
                  <div key={office.country} className="premium-card p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{office.flag}</span>
                      <div>
                        <h3 className="font-display font-semibold text-foreground">{office.country}</h3>
                        <p className="text-sm text-muted-foreground">{office.city}</p>
                      </div>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-4 w-4 text-accent mt-0.5" />
                        <span className="text-muted-foreground">{office.address}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-accent" />
                        <a href={`tel:${office.phone}`} className="text-foreground hover:text-accent transition-colors">
                          {office.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Mail className="h-4 w-4 text-accent" />
                        <a href={`mailto:${office.email}`} className="text-foreground hover:text-accent transition-colors">
                          {office.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">{office.hours}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contacts;
