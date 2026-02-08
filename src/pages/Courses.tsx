import { Link } from 'react-router-dom';
import { ArrowRight, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layout } from '@/components/layout/Layout';

const courseCategories = [
  {
    name: 'Dynamic Positioning',
    description: 'Master DP systems operation, maintenance, and advanced maneuvering techniques for offshore vessels.',
    image: 'https://images.unsplash.com/photo-1541960071727-c531398e7494?w=600&h=400&fit=crop',
    path: '/courses/dynamic-positioning',
    courseCount: 12,
  },
  {
    name: 'OPITO Training',
    description: 'Industry-recognized offshore safety standards and emergency response training programs.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
    path: '/courses/opito',
    courseCount: 18,
  },
  {
    name: 'GWO Training',
    description: 'Global Wind Organisation certified programs for wind energy industry professionals.',
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=600&h=400&fit=crop',
    path: '/courses/gwo',
    courseCount: 15,
  },
  {
    name: 'Crane Operation',
    description: 'Expert crane handling, rigging, and safety protocols for offshore operations.',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&h=400&fit=crop',
    path: '/courses/crane-operation',
    courseCount: 8,
  },
  {
    name: 'Barge and MOU',
    description: 'Mobile Offshore Unit operations, stability, and emergency procedures training.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop',
    path: '/courses/barge-mou',
    courseCount: 6,
  },
  {
    name: 'Ship Handling',
    description: 'Advanced vessel maneuvering, navigation, and ship handling techniques.',
    image: 'https://images.unsplash.com/photo-1559825481-12a05cc00344?w=600&h=400&fit=crop',
    path: '/courses/ship-handling',
    courseCount: 10,
  },
  {
    name: 'QHSE Training',
    description: 'Quality, Health, Safety & Environment management systems and compliance.',
    image: 'https://images.unsplash.com/photo-1581093458791-9d42e3c601db?w=600&h=400&fit=crop',
    path: '/courses/qhse',
    courseCount: 14,
  },
  {
    name: 'Basic Safety',
    description: 'Essential offshore survival skills including sea survival, firefighting, and first aid.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    path: '/courses/basic-safety',
    courseCount: 20,
  },
  {
    name: 'Offshore Familiarization',
    description: 'Introduction to offshore operations, safety protocols, and working environment.',
    image: 'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?w=600&h=400&fit=crop',
    path: '/courses/offshore-familiarization',
    courseCount: 5,
  },
  {
    name: 'High Voltage Training',
    description: 'Electrical safety, high voltage systems operation, and maintenance procedures.',
    image: 'https://images.unsplash.com/photo-1558618047-f4b511e59290?w=600&h=400&fit=crop',
    path: '/courses/high-voltage',
    courseCount: 7,
  },
  {
    name: 'Onboard Training',
    description: 'Customized training delivered directly on your vessel or facility.',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=600&h=400&fit=crop',
    path: '/courses/onboard',
    courseCount: 4,
  },
  {
    name: 'Tailormade Courses',
    description: 'Custom training solutions designed to meet your specific requirements.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop',
    path: '/courses/tailormade',
    courseCount: 0,
  },
];

const Courses = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(185,75%,42%)_0%,transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,hsl(210,65%,28%)_0%,transparent_50%)]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Training Programs
            </h1>
            <p className="text-xl text-white/80 mb-10">
              Comprehensive offshore training solutions designed to meet the highest 
              international standards across all aspects of energy industry operations.
            </p>

            {/* Search Bar */}
            <div className="flex gap-3 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                <Input
                  type="search"
                  placeholder="Search courses..."
                  className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-turquoise-400"
                />
              </div>
              <Button variant="outline" className="h-14 px-6 border-white/20 text-white hover:bg-white/10">
                <Filter className="h-5 w-5 mr-2" />
                Filter
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Course Categories Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courseCategories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                className="group premium-card"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                      {category.name}
                    </h3>
                    {category.courseCount > 0 && (
                      <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                        {category.courseCount} courses
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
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

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We offer tailormade training solutions designed to meet your specific requirements. 
            Contact us to discuss your training needs.
          </p>
          <Link to="/contacts">
            <Button className="btn-hero">
              <span className="flex items-center gap-2">
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </span>
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Courses;
