import { Link } from 'react-router-dom';
import { ArrowRight, Users, Ship, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const CrewManagement = () => (
  <Layout>
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1559825481-12a05cc00344?w=1920&h=800&fit=crop" alt="Crew" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <Users className="h-16 w-16 text-turquoise-400 mb-6" />
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">Lerus Crew Management</h1>
          <p className="text-xl text-white/80 mb-8">Professional crew management services for the maritime and offshore industry, providing qualified personnel worldwide.</p>
          <Link to="/contacts"><Button className="btn-hero"><span className="flex items-center gap-2">Contact Us<ArrowRight className="h-5 w-5" /></span></Button></Link>
        </div>
      </div>
    </section>
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-display text-3xl font-bold text-foreground mb-6">Our Services</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">Lerus Crew Management provides comprehensive crew management solutions including recruitment, training coordination, certification management, and deployment services for offshore and maritime operations worldwide.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {['Crew Recruitment', 'Training Coordination', 'Certification Management', 'Global Deployment'].map(s => (
            <div key={s} className="premium-card p-6"><h3 className="font-display font-semibold text-foreground">{s}</h3></div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

const ShipService = () => (
  <Layout>
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1920&h=800&fit=crop" alt="Ship" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <Ship className="h-16 w-16 text-turquoise-400 mb-6" />
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">Lerus Ship's Service & Supplies</h1>
          <p className="text-xl text-white/80 mb-8">Complete ship supply and services solutions for vessels worldwide.</p>
          <Link to="/contacts"><Button className="btn-hero"><span className="flex items-center gap-2">Contact Us<ArrowRight className="h-5 w-5" /></span></Button></Link>
        </div>
      </div>
    </section>
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-display text-3xl font-bold text-foreground mb-6">Our Services</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">We provide comprehensive ship supply services including provisions, spare parts, equipment, and technical supplies to vessels at ports worldwide.</p>
      </div>
    </section>
  </Layout>
);

const Consulting = () => (
  <Layout>
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=800&fit=crop" alt="Consulting" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <Wrench className="h-16 w-16 text-turquoise-400 mb-6" />
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">Lerus Consulting</h1>
          <p className="text-xl text-white/80 mb-8">Expert maritime and offshore consulting services for the energy industry.</p>
          <Link to="/contacts"><Button className="btn-hero"><span className="flex items-center gap-2">Contact Us<ArrowRight className="h-5 w-5" /></span></Button></Link>
        </div>
      </div>
    </section>
    <section className="section-padding bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-display text-3xl font-bold text-foreground mb-6">Our Services</h2>
        <p className="text-muted-foreground leading-relaxed">We offer specialized consulting services for maritime and offshore operations including regulatory compliance, safety management, and operational optimization.</p>
      </div>
    </section>
  </Layout>
);

export { CrewManagement, ShipService, Consulting };
