import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerLinks = {
  company: [
    { name: 'About Us', path: '/about' },
    { name: 'News', path: '/news' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Contacts', path: '/contacts' },
  ],
  courses: [
    { name: 'Dynamic Positioning', path: '/courses/dynamic-positioning' },
    { name: 'OPITO Training', path: '/courses/opito' },
    { name: 'GWO Training', path: '/courses/gwo' },
    { name: 'Crane Operation', path: '/courses/crane-operation' },
  ],
  countries: [
    { name: 'Ukraine', path: '/courses/country/ukraine' },
    { name: 'Singapore', path: '/courses/country/singapore' },
    { name: 'Malaysia', path: '/courses/country/malaysia' },
    { name: 'Bulgaria', path: '/courses/country/bulgaria' },
  ],
  support: [
    { name: 'F.A.Q', path: '/faq' },
    { name: 'Verification', path: '/verification' },
    { name: 'Sitemap', path: '/sitemap' },
  ],
};

const certifications = [
  { name: 'IMCA Member', logo: '🏛️' },
  { name: 'OPITO Approved', logo: '⚓' },
  { name: 'The Nautical Institute', logo: '🧭' },
  { name: 'Bureau Veritas', logo: '✓' },
  { name: 'GWO Certified', logo: '💨' },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Certifications Bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <span className="text-2xl">{cert.logo}</span>
                <span className="text-sm font-medium">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src="/logo.svg" alt="Lerus Training Center" className="w-12 h-12 rounded-xl flex-shrink-0" />
              <div>
                <h2 className="font-display font-bold text-xl">LERUS TRAINING</h2>
                <p className="text-xs text-white/60">energy industry solutions</p>
              </div>
            </Link>
            <p className="text-white/70 mb-6 leading-relaxed">
              Global training provider of Oil-and-Gas and Renewable Energy training courses, 
              delivering comprehensive programs designed to meet the highest industry standards.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@lerus.com" className="flex items-center gap-3 text-white/70 hover:text-turquoise-400 transition-colors">
                <Mail className="h-5 w-5" />
                <span>info@lerus.com</span>
              </a>
              <a href="tel:+380487878787" className="flex items-center gap-3 text-white/70 hover:text-turquoise-400 transition-colors">
                <Phone className="h-5 w-5" />
                <span>+380 48 787 87 87</span>
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Global presence in 8 countries worldwide</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-turquoise-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Courses</h3>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-turquoise-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Countries</h3>
            <ul className="space-y-3">
              {footerLinks.countries.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-turquoise-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-turquoise-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-display font-semibold text-2xl mb-2">Subscribe to our Newsletter</h3>
            <p className="text-white/60 mb-6">
              Stay updated with the latest training opportunities and industry news.
            </p>
            <form className="flex gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-turquoise-400"
              />
              <Button className="btn-hero px-6">
                <span className="flex items-center gap-2">
                  Subscribe
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
            <p>© {new Date().getFullYear()} Lerus Training. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
