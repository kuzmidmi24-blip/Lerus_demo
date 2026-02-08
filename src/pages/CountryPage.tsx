import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, MapPin, Phone, Mail, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const countriesData: Record<string, {
  name: string;
  flag: string;
  description: string;
  image: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  courses: string[];
}> = {
  'ukraine': {
    name: 'Ukraine',
    flag: '🇺🇦',
    description: 'Our headquarters and primary training center, offering the full range of offshore training programs with state-of-the-art simulation equipment.',
    image: 'https://images.unsplash.com/photo-1561542320-9a18cd340469?w=1200&h=600&fit=crop',
    city: 'Odesa',
    address: 'Lerus Training Center, Odesa, Ukraine',
    phone: '+380 48 787 87 87',
    email: 'ukraine@lerus.com',
    courses: ['Dynamic Positioning', 'OPITO Training', 'GWO Training', 'Crane Operation', 'Ship Handling', 'QHSE Training'],
  },
  'singapore': {
    name: 'Singapore',
    flag: '🇸🇬',
    description: 'Strategically located in Asia-Pacific, our Singapore center serves the growing offshore energy market in the region.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=1200&h=600&fit=crop',
    city: 'Singapore',
    address: 'Lerus Training Center, Singapore',
    phone: '+65 6XXX XXXX',
    email: 'singapore@lerus.com',
    courses: ['Dynamic Positioning', 'OPITO Training', 'GWO Training', 'Basic Safety'],
  },
  'malaysia': {
    name: 'Malaysia',
    flag: '🇲🇾',
    description: 'Serving the Malaysian oil and gas industry with comprehensive training solutions and HRDC approved programs.',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&h=600&fit=crop',
    city: 'Kuala Lumpur',
    address: 'Lerus Training Center, Malaysia',
    phone: '+60 3 XXXX XXXX',
    email: 'malaysia@lerus.com',
    courses: ['Dynamic Positioning', 'OPITO Training', 'GWO Training', 'Crane Operation'],
  },
  'bulgaria': {
    name: 'Bulgaria',
    flag: '🇧🇬',
    description: 'Our newest European training center in Varna, offering GWO and offshore training programs.',
    image: 'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?w=1200&h=600&fit=crop',
    city: 'Varna',
    address: 'Lerus Training Center, Varna, Bulgaria',
    phone: '+359 XX XXX XXXX',
    email: 'bulgaria@lerus.com',
    courses: ['GWO Training', 'Basic Safety', 'QHSE Training'],
  },
};

const CountryPage = () => {
  const { country } = useParams<{ country: string }>();
  const countryData = country ? countriesData[country] : null;

  if (!countryData) {
    return (
      <Layout>
        <div className="section-padding">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">Country Not Found</h1>
            <p className="text-muted-foreground mb-8">The country you're looking for doesn't exist.</p>
            <Link to="/courses">
              <Button className="btn-hero">
                <span className="flex items-center gap-2">
                  <ArrowLeft className="h-5 w-5" />
                  Back to Courses
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={countryData.image}
            alt={countryData.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <Link to="/courses" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to all courses
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-6xl">{countryData.flag}</span>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
              {countryData.name}
            </h1>
          </div>
          <p className="text-xl text-white/80 max-w-2xl">
            {countryData.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="premium-card p-8 sticky top-32">
                <h2 className="font-display text-xl font-semibold text-foreground mb-6">Training Center</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-accent mt-1" />
                    <div>
                      <p className="font-medium text-foreground">{countryData.city}</p>
                      <p className="text-sm text-muted-foreground">{countryData.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-accent" />
                    <a href={`tel:${countryData.phone}`} className="text-foreground hover:text-accent transition-colors">
                      {countryData.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-accent" />
                    <a href={`mailto:${countryData.email}`} className="text-foreground hover:text-accent transition-colors">
                      {countryData.email}
                    </a>
                  </div>
                </div>
                <div className="mt-8">
                  <Link to="/contacts">
                    <Button className="w-full btn-hero">
                      <span>Contact This Center</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Available Courses */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-8">
                Available Training Programs
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {countryData.courses.map((course) => (
                  <Link
                    key={course}
                    to={`/courses/${course.toLowerCase().replace(/\s+/g, '-')}`}
                    className="premium-card p-6 flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Check className="h-5 w-5 text-accent" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display font-semibold text-foreground group-hover:text-accent transition-colors">
                        {course}
                      </h3>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CountryPage;
