import { Link } from 'react-router-dom';
import { ArrowRight, Users, Globe, Award, Target, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const countries = [
  { name: 'Ukraine', flag: '🇺🇦' },
  { name: 'Singapore', flag: '🇸🇬' },
  { name: 'Indonesia', flag: '🇮🇩' },
  { name: 'Malaysia', flag: '🇲🇾' },
  { name: 'Bulgaria', flag: '🇧🇬' },
  { name: 'Türkiye', flag: '🇹🇷' },
  { name: 'Lithuania', flag: '🇱🇹' },
  { name: 'Vietnam', flag: '🇻🇳' },
];

const standards = [
  'International Maritime Organization (IMO)',
  'The Nautical Institute',
  'OPITO',
  'DNV',
  'Global Wind Organisation (GWO)',
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'Delivering world-class training that exceeds industry standards',
  },
  {
    icon: Users,
    title: 'Expertise',
    description: 'Instructors with real offshore experience and deep technical knowledge',
  },
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Training centers strategically located across 8 countries worldwide',
  },
  {
    icon: Award,
    title: 'Accreditation',
    description: 'Fully certified by leading international maritime and energy organizations',
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=800&fit=crop"
            alt="Offshore platform"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
              About Lerus Training
            </h1>
            <p className="text-xl md:text-2xl text-white/80 leading-relaxed">
              A global training provider of Oil-and Gas and Renewable Energy training courses, 
              delivering a comprehensive range of programs designed to meet the highest industry standards.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                World-Class Training Infrastructure
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our courses are built on well-structured training programs and conducted using 
                state-of-the-art equipment, combined with the real offshore experience of our instructors.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We offer training in strict accordance with international standards, ensuring 
                compliance with the requirements of shipowners, operators, charterers, and 
                globally recognized organizations.
              </p>

              <div className="space-y-3 mb-8">
                {standards.map((standard) => (
                  <div key={standard} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-foreground">{standard}</span>
                  </div>
                ))}
              </div>

              <Link to="/courses">
                <Button className="btn-hero">
                  <span className="flex items-center gap-2">
                    Browse Our Courses
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Button>
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581093458791-9d42e3c601db?w=800&h=600&fit=crop"
                  alt="Training facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-navy-900 rounded-2xl p-6 text-white shadow-2xl">
                <div className="font-display text-4xl font-bold text-turquoise-400 mb-1">15+</div>
                <div className="text-white/70">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Centers */}
      <section className="section-padding bg-navy-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Training Centers Worldwide
            </h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Strategic locations to serve our global clientele with the same high standards
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {countries.map((country) => (
              <Link
                key={country.name}
                to={`/courses/country/${country.name.toLowerCase().replace('ü', 'u')}`}
                className="group bg-white/5 rounded-xl p-6 text-center border border-white/10 hover:border-turquoise-500/30 hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-4xl mb-3 block">{country.flag}</span>
                <span className="font-display font-semibold text-white group-hover:text-turquoise-400 transition-colors">
                  {country.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="premium-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-ocean-surface flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-ocean-dark" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Partner With Us
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Whether you're an individual looking to advance your career or an organization 
            seeking comprehensive training solutions, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacts">
              <Button className="btn-hero text-lg px-10 py-6">
                <span className="flex items-center gap-2">
                  Contact Us
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </Link>
            <Link to="/facilities">
              <Button className="btn-outline-hero text-lg px-10 py-6">
                View Facilities
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
