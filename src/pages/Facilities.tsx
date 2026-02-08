import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, MapPin, Users, Cpu, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const countries = [
  { id: 'ukraine', name: 'Ukraine', flag: '🇺🇦' },
  { id: 'singapore', name: 'Singapore', flag: '🇸🇬' },
  { id: 'indonesia', name: 'Indonesia', flag: '🇮🇩' },
  { id: 'malaysia', name: 'Malaysia', flag: '🇲🇾' },
  { id: 'bulgaria', name: 'Bulgaria', flag: '🇧🇬' },
  { id: 'turkey', name: 'Türkiye', flag: '🇹🇷' },
  { id: 'lithuania', name: 'Lithuania', flag: '🇱🇹' },
  { id: 'vietnam', name: 'Vietnam', flag: '🇻🇳' },
];

const facilities = [
  {
    title: 'DP Simulators',
    description: 'State-of-the-art Dynamic Positioning simulators for realistic training scenarios',
    icon: Cpu,
  },
  {
    title: 'Training Classrooms',
    description: 'Modern classrooms equipped with latest audiovisual technology',
    icon: Building,
  },
  {
    title: 'Practical Training Areas',
    description: 'Dedicated areas for hands-on training including firefighting and sea survival',
    icon: Users,
  },
  {
    title: 'Safety Equipment',
    description: 'Full range of offshore safety and survival equipment for practical exercises',
    icon: MapPin,
  },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1581093458791-9d42e3c601db?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1541960071727-c531398e7494?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=600&h=400&fit=crop',
];

const Facilities = () => {
  const [activeCountry, setActiveCountry] = useState('ukraine');

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581093458791-9d42e3c601db?w=1920&h=800&fit=crop"
            alt="Training facility"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Training Facilities
            </h1>
            <p className="text-xl text-white/80 mb-8">
              State-of-the-art training centers equipped with modern simulation technology 
              and practical training areas across 8 countries worldwide.
            </p>
            <Button className="btn-hero">
              <span className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                Watch Video Tour
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Country Tabs */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <Tabs value={activeCountry} onValueChange={setActiveCountry} className="w-full">
            <TabsList className="w-full flex flex-wrap justify-center gap-2 bg-transparent h-auto mb-12">
              {countries.map((country) => (
                <TabsTrigger
                  key={country.id}
                  value={country.id}
                  className="px-6 py-3 rounded-lg data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                >
                  <span className="mr-2">{country.flag}</span>
                  {country.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {countries.map((country) => (
              <TabsContent key={country.id} value={country.id} className="mt-0">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                      {country.name} Training Center
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      Our {country.name} facility features modern classrooms, advanced simulation 
                      equipment, and dedicated practical training areas. The center is fully 
                      equipped to deliver our complete range of offshore training programs.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {facilities.slice(0, 4).map((facility) => (
                        <div key={facility.title} className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <facility.icon className="h-5 w-5 text-accent" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground text-sm">{facility.title}</h4>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Link to={`/courses/country/${country.id}`}>
                      <Button className="btn-hero">
                        <span>View Available Courses</span>
                      </Button>
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {galleryImages.slice(0, 4).map((image, index) => (
                      <div
                        key={index}
                        className={`rounded-2xl overflow-hidden ${index === 0 ? 'col-span-2' : ''}`}
                      >
                        <img
                          src={image}
                          alt={`Training facility ${index + 1}`}
                          className="w-full h-full object-cover aspect-video"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="section-padding bg-navy-950">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              World-Class Equipment
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Our facilities feature the latest simulation technology and equipment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facilities.map((facility) => (
              <div key={facility.title} className="bg-white/5 rounded-2xl p-8 border border-white/10 hover:border-turquoise-500/30 transition-colors">
                <div className="w-14 h-14 rounded-2xl bg-gradient-ocean-surface flex items-center justify-center mb-6">
                  <facility.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-3">
                  {facility.title}
                </h3>
                <p className="text-white/60 text-sm">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Visit Our Facilities
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Schedule a tour of our training centers and see our world-class facilities firsthand.
          </p>
          <Link to="/contacts">
            <Button className="btn-hero">
              <span>Schedule a Visit</span>
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Facilities;
