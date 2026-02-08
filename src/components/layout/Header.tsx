import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Search, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const courseCategories = [
  { name: 'Dynamic Positioning', path: '/courses/dynamic-positioning' },
  { name: 'OPITO Training', path: '/courses/opito' },
  { name: 'GWO Training', path: '/courses/gwo' },
  { name: 'Crane Operation', path: '/courses/crane-operation' },
  { name: 'Barge and MOU', path: '/courses/barge-mou' },
  { name: 'Ship Handling', path: '/courses/ship-handling' },
  { name: 'QHSE Training', path: '/courses/qhse' },
  { name: 'Basic Safety', path: '/courses/basic-safety' },
  { name: 'High Voltage Training', path: '/courses/high-voltage' },
  { name: 'Onboard Training', path: '/courses/onboard' },
  { name: 'Tailormade Courses', path: '/courses/tailormade' },
];

const countries = [
  { name: 'Ukraine', path: '/courses/country/ukraine' },
  { name: 'Singapore', path: '/courses/country/singapore' },
  { name: 'Indonesia', path: '/courses/country/indonesia' },
  { name: 'Malaysia', path: '/courses/country/malaysia' },
  { name: 'Bulgaria', path: '/courses/country/bulgaria' },
  { name: 'Türkiye', path: '/courses/country/turkey' },
  { name: 'Lithuania', path: '/courses/country/lithuania' },
  { name: 'Vietnam', path: '/courses/country/vietnam' },
];

const lerusCompanies = [
  { name: 'Lerus Crew Management', path: '/companies/crew-management' },
  { name: "Lerus Ship's Service And Supplies", path: '/companies/ship-service' },
  { name: 'Lerus Consulting', path: '/companies/consulting' },
];

const mainNavItems = [
  { name: 'About Us', path: '/about' },
  { name: 'Courses', path: '/courses', hasDropdown: true, items: courseCategories },
  { name: 'Browse by Country', path: '/courses', hasDropdown: true, items: countries },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Verification', path: '/verification' },
  { name: 'F.A.Q', path: '/faq' },
  { name: 'News', path: '/news' },
  { name: 'Contacts', path: '/contacts' },
  { name: 'Lerus Companies', path: '#', hasDropdown: true, items: lerusCompanies },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border/50">
      {/* Top Bar - News Banner */}
      <div className="bg-navy-900 text-white text-sm py-2">
        <div className="container mx-auto px-4 flex items-center justify-center gap-2">
          <span className="font-medium text-turquoise-400">News:</span>
          <Link to="/news" className="hover:text-turquoise-400 transition-colors truncate">
            GWO BTT accreditation in Bulgaria obtained by Lerus Training
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/logo.svg" alt="Lerus Training Center" className="w-12 h-12 rounded-xl flex-shrink-0" />
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-xl text-navy-900">LERUS TRAINING</h1>
              <p className="text-xs text-muted-foreground -mt-0.5">energy industry solutions</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {mainNavItems.map((item) => (
              item.hasDropdown ? (
                <DropdownMenu key={item.name}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="btn-nav flex items-center gap-1">
                      {item.name}
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-56 bg-white/95 backdrop-blur-md">
                    {item.items?.map((subItem) => (
                      <DropdownMenuItem key={subItem.path} asChild>
                        <Link 
                          to={subItem.path} 
                          className="w-full cursor-pointer hover:text-accent"
                        >
                          {subItem.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "btn-nav animated-underline",
                    isActive(item.path) && "nav-active"
                  )}
                >
                  {item.name}
                </Link>
              )
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Globe className="h-5 w-5" />
            </Button>
            <Link to="/courses">
              <Button className="hidden sm:flex btn-hero text-sm py-2 px-4">
                <span>Browse Courses</span>
              </Button>
            </Link>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[calc(4rem+40px)] bottom-0 bg-white/98 backdrop-blur-lg overflow-y-auto animate-fade-in">
          <nav className="container mx-auto px-4 py-6 space-y-2">
            {mainNavItems.map((item) => (
              <div key={item.name}>
                {item.hasDropdown ? (
                  <div className="space-y-1">
                    <span className="block py-3 px-4 font-semibold text-navy-900 border-b border-border/50">
                      {item.name}
                    </span>
                    <div className="pl-4 space-y-1">
                      {item.items?.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          className="block py-2 px-4 text-muted-foreground hover:text-accent transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={cn(
                      "block py-3 px-4 font-medium transition-colors rounded-lg",
                      isActive(item.path) 
                        ? "bg-accent/10 text-accent" 
                        : "hover:bg-muted text-navy-900"
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link to="/courses" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full btn-hero">
                  <span>Browse Courses</span>
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
