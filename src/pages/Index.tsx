import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Award, Cpu, Shield, Users, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const courseCategories = [
  {
    name: 'Dynamic Positioning',
    description: 'Master DP systems operation and maintenance',
    image: 'https://images.unsplash.com/photo-1541960071727-c531398e7494?w=600&h=400&fit=crop',
    path: '/courses/dynamic-positioning',
  },
  {
    name: 'OPITO Training',
    description: 'Industry-recognized offshore safety standards',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
    path: '/courses/opito',
  },
  {
    name: 'GWO Training',
    description: 'Global Wind Organisation certified programs',
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop',
    path: '/courses/gwo',
  },
  {
    name: 'Crane Operation',
    description: 'Expert crane handling and safety protocols',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&h=400&fit=crop',
    path: '/courses/crane-operation',
  },
  {
    name: 'Barge and MOU',
    description: 'Mobile Offshore Unit operations training',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop',
    path: '/courses/barge-mou',
  },
  {
    name: 'Ship Handling',
    description: 'Advanced vessel maneuvering techniques',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=600&h=400&fit=crop',
    path: '/courses/ship-handling',
  },
  {
    name: 'QHSE Training',
    description: 'Quality, Health, Safety & Environment',
    image: 'https://images.unsplash.com/photo-1581093458791-9d42e3c601db?w=600&h=400&fit=crop',
    path: '/courses/qhse',
  },
  {
    name: 'Basic Safety',
    description: 'Essential offshore survival skills',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    path: '/courses/basic-safety',
  },
];

const countries = [
  { name: 'Ukraine', flag: '🇺🇦', path: '/courses/country/ukraine', image: 'https://images.unsplash.com/photo-1561542320-9a18cd340469?w=400&h=300&fit=crop' },
  { name: 'Singapore', flag: '🇸🇬', path: '/courses/country/singapore', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&h=300&fit=crop' },
  { name: 'Indonesia', flag: '🇮🇩', path: '/courses/country/indonesia', image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&h=300&fit=crop' },
  { name: 'Malaysia', flag: '🇲🇾', path: '/courses/country/malaysia', image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=400&h=300&fit=crop' },
  { name: 'Bulgaria', flag: '🇧🇬', path: '/courses/country/bulgaria', image: 'https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?w=400&h=300&fit=crop' },
  { name: 'Türkiye', flag: '🇹🇷', path: '/courses/country/turkey', image: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=400&h=300&fit=crop' },
  { name: 'Lithuania', flag: '🇱🇹', path: '/courses/country/lithuania', image: 'https://images.unsplash.com/photo-1576048728550-5bcd4ded8ebb?w=400&h=300&fit=crop' },
  { name: 'Vietnam', flag: '🇻🇳', path: '/courses/country/vietnam', image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&h=300&fit=crop' },
];

const newsItems = [
  {
    date: '23 Jan 2026',
    title: 'GWO BTT accreditation in Bulgaria obtained by Lerus Training',
    excerpt: 'We are pleased to announce that VERY FIRST GWO BTT accreditation in Bulgaria obtained by Lerus Training, Varna',
    path: '/news/gwo-btt-bulgaria',
  },
  {
    date: '24 Dec 2025',
    title: 'Special Discount on GWO Basic Safety Training in Varna!',
    excerpt: 'Lerus Training is offering GWO Basic Safety Training (BST) in Varna at a special price — 700 EUR for all 5 modules.',
    path: '/news/gwo-bst-varna',
  },
  {
    date: '12 Aug 2025',
    title: 'Lerus Malaysia Receives HRDC Approval',
    excerpt: 'Lerus Malaysia has been officially registered as a training provider with PSMB under HRDC.',
    path: '/news/hrdc-approval',
  },
];

const features = [
  {
    icon: Award,
    title: 'International Certificate',
    description: 'We issue internationally recognized certificates after course completion. Verify anytime.',
  },
  {
    icon: Globe,
    title: 'Courses in 8 Countries',
    description: 'Individual and group booking options available across eight countries worldwide.',
  },
  {
    icon: Cpu,
    title: 'Latest Technologies',
    description: 'Modern simulation equipment and software solutions for realistic training conditions.',
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541960071727-c531398e7494?w=1920&h=1080&fit=crop"
            alt="Offshore platform at sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-800/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-turquoise-500/20 border border-turquoise-500/30 text-turquoise-400 text-sm font-medium mb-8 animate-fade-in">
              <Shield className="h-4 w-4" />
              <span>Globally Certified Training Provider</span>
            </div>
            
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.1] animate-fade-in-up">
              Energy Industry
              <span className="block text-gradient-ocean">Personnel Training</span>
              <span className="block">Solutions Worldwide</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Enhance safety and gain thorough insight of the theory and practice 
              with world-class offshore training programs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/courses">
                <Button className="btn-hero text-lg px-10 py-6">
                  <span className="flex items-center gap-2">
                    Browse Courses
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Button>
              </Link>
              <Link to="/about">
                <Button className="btn-outline-hero text-lg px-10 py-6">
                  Learn About Us
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div>
                <div className="font-display text-4xl md:text-5xl font-bold text-turquoise-400">8</div>
                <div className="text-white/60 mt-1">Countries</div>
              </div>
              <div>
                <div className="font-display text-4xl md:text-5xl font-bold text-turquoise-400">50+</div>
                <div className="text-white/60 mt-1">Courses</div>
              </div>
              <div>
                <div className="font-display text-4xl md:text-5xl font-bold text-turquoise-400">20k+</div>
                <div className="text-white/60 mt-1">Trained Professionals</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Course Categories */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Training Programs
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive offshore training solutions designed to meet the highest industry standards
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {courseCategories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                className="group premium-card"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {category.description}
                  </p>
                  <span className="inline-flex items-center text-accent text-sm font-medium">
                    View courses
                    <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="section-padding bg-navy-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
                Latest News
              </h2>
              <p className="text-white/70 text-lg max-w-xl">
                Stay updated with the latest developments in offshore training and industry news
              </p>
            </div>
            <Link to="/news" className="mt-6 md:mt-0">
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                All News
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsItems.map((news) => (
              <Link
                key={news.title}
                to={news.path}
                className="group bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-turquoise-500/30 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-turquoise-400 text-sm font-medium mb-3">{news.date}</div>
                <h3 className="font-display text-xl font-semibold text-white mb-3 group-hover:text-turquoise-400 transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-white/60 text-sm line-clamp-3">{news.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Section */}
      <section className="section-padding bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4">
          <div className="section-header">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Browse by Country
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find training programs available in your region
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {countries.map((country) => (
              <Link
                key={country.name}
                to={country.path}
                className="group country-card aspect-[4/3] relative overflow-hidden"
              >
                <img
                  src={country.image}
                  alt={country.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{country.flag}</span>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-white">
                      {country.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Training is the Best Investment
            </h2>
            <p className="text-xl text-muted-foreground">in your life</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="premium-card p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-ocean-surface flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=800&fit=crop"
            alt="Offshore training"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy-950/90" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Advance Your Career?
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Join thousands of professionals who have enhanced their skills with our 
            internationally recognized training programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/courses">
              <Button className="btn-hero text-lg px-10 py-6">
                <span className="flex items-center gap-2">
                  Explore All Courses
                  <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </Link>
            <Link to="/contacts">
              <Button className="btn-outline-hero text-lg px-10 py-6">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
