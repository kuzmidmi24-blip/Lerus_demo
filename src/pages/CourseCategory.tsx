import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Clock, Calendar, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const categoriesData: Record<string, {
  name: string;
  description: string;
  longDescription: string;
  image: string;
  courses: { name: string; duration: string; price: string; }[];
}> = {
  'dynamic-positioning': {
    name: 'Dynamic Positioning',
    description: 'Master DP systems operation and maintenance',
    longDescription: 'Our Dynamic Positioning training programs are designed to provide comprehensive knowledge and practical skills for operating DP systems on offshore vessels. From induction courses to advanced operator training, we cover all aspects of DP operations in accordance with The Nautical Institute standards.',
    image: 'https://images.unsplash.com/photo-1541960071727-c531398e7494?w=1200&h=600&fit=crop',
    courses: [
      { name: 'DP Induction', duration: '5 days', price: '€1,500' },
      { name: 'DP Simulator', duration: '5 days', price: '€2,000' },
      { name: 'DP Advanced', duration: '5 days', price: '€2,500' },
      { name: 'DP Revalidation', duration: '3 days', price: '€1,200' },
      { name: 'DP Maintenance', duration: '5 days', price: '€1,800' },
    ],
  },
  'opito': {
    name: 'OPITO Training',
    description: 'Industry-recognized offshore safety standards',
    longDescription: 'OPITO approved training programs covering essential safety and emergency response skills required for offshore oil and gas operations. Our courses meet the highest international safety standards and are recognized worldwide.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&h=600&fit=crop',
    courses: [
      { name: 'BOSIET', duration: '4 days', price: '€1,200' },
      { name: 'FOET', duration: '1 day', price: '€400' },
      { name: 'HUET', duration: '1 day', price: '€500' },
      { name: 'MIST', duration: '3 days', price: '€800' },
      { name: 'Rigger Training', duration: '5 days', price: '€1,100' },
    ],
  },
  'gwo': {
    name: 'GWO Training',
    description: 'Global Wind Organisation certified programs',
    longDescription: 'GWO certified training programs developed to ensure safety standards in the wind energy industry. Our courses cover basic safety training, technical training, and advanced rescue operations.',
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1200&h=600&fit=crop',
    courses: [
      { name: 'GWO BST Full', duration: '5 days', price: '€900' },
      { name: 'GWO BST Refresh', duration: '2 days', price: '€400' },
      { name: 'GWO BTT', duration: '4 days', price: '€800' },
      { name: 'GWO ART', duration: '3 days', price: '€700' },
      { name: 'GWO EFA', duration: '2 days', price: '€350' },
    ],
  },
};

const CourseCategory = () => {
  const { category } = useParams<{ category: string }>();
  const categoryData = category ? categoriesData[category] : null;

  if (!categoryData) {
    return (
      <Layout>
        <div className="section-padding">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-display text-4xl font-bold text-foreground mb-4">Category Not Found</h1>
            <p className="text-muted-foreground mb-8">The course category you're looking for doesn't exist.</p>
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
            src={categoryData.image}
            alt={categoryData.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/90 to-navy-800/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <Link to="/courses" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to all courses
          </Link>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-4">
            {categoryData.name}
          </h1>
          <p className="text-xl text-white/80 max-w-2xl">
            {categoryData.description}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Description */}
            <div className="lg:col-span-1">
              <div className="premium-card p-8 sticky top-32">
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">About this program</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {categoryData.longDescription}
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-accent" />
                    <span className="text-foreground">Internationally recognized</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-accent" />
                    <span className="text-foreground">Expert instructors</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-accent" />
                    <span className="text-foreground">Modern simulators</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Courses List */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-foreground mb-8">
                Available Courses
              </h2>
              <div className="space-y-4">
                {categoryData.courses.map((course) => (
                  <div
                    key={course.name}
                    className="premium-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        {course.name}
                      </h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          Multiple locations
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-xl font-bold text-accent">
                        {course.price}
                      </span>
                      <Button className="btn-hero py-2 px-4">
                        <span>Book Now</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-4">
            Need help choosing the right course?
          </h2>
          <p className="text-muted-foreground mb-8">
            Our team is ready to help you find the perfect training program for your needs.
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

export default CourseCategory;
