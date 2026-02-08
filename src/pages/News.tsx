import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';

const newsItems = [
  {
    id: 'gwo-btt-bulgaria',
    date: '23 January 2026',
    title: 'GWO BTT accreditation in Bulgaria obtained by Lerus Training',
    excerpt: 'We are pleased to announce that VERY FIRST GWO BTT accreditation in Bulgaria obtained by Lerus Training, Varna. This milestone marks a significant expansion of our wind energy training capabilities in the European market.',
    image: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&h=500&fit=crop',
    category: 'Accreditation',
  },
  {
    id: 'gwo-bst-varna',
    date: '24 December 2025',
    title: 'Special Discount on GWO Basic Safety Training in Varna!',
    excerpt: 'Lerus Training is offering GWO Basic Safety Training (BST) in Varna at a special price — 700 EUR for all 5 modules. This limited-time offer provides excellent value for wind energy professionals.',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=500&fit=crop',
    category: 'Promotion',
  },
  {
    id: 'hrdc-approval',
    date: '12 August 2025',
    title: 'Lerus Malaysia Receives HRDC Approval to Deliver Claimable Training',
    excerpt: 'Lerus Malaysia is pleased to announce that it has been officially registered as a training provider with Pembangunan Sumber Manusia Berhad (PSMB) under the Human Resource Development Corporation (HRDC).',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&h=500&fit=crop',
    category: 'Expansion',
  },
  {
    id: 'dp-revalidation-update',
    date: '19 July 2025',
    title: 'DP Revalidation Now Possible 12 Months in Advance – NI Update',
    excerpt: 'The Nautical Institute has updated their DP certification requirements, now allowing revalidation up to 12 months before certificate expiry. Lerus Training has adopted this update immediately.',
    image: 'https://images.unsplash.com/photo-1541960071727-c531398e7494?w=800&h=500&fit=crop',
    category: 'Industry Update',
  },
  {
    id: 'singapore-expansion',
    date: '5 June 2025',
    title: 'Lerus Training Expands Singapore Operations',
    excerpt: 'In response to growing demand in the Asia-Pacific region, we are expanding our Singapore training facility with additional simulator capacity and classroom space.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&h=500&fit=crop',
    category: 'Expansion',
  },
  {
    id: 'new-opito-courses',
    date: '18 April 2025',
    title: 'New OPITO Courses Added to Training Portfolio',
    excerpt: 'We are proud to announce the addition of several new OPITO-approved courses to our training portfolio, including advanced rigger training and banksman/slinger operations.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop',
    category: 'New Course',
  },
];

const News = () => {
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
              Lerus Training News
            </h1>
            <p className="text-xl text-white/80">
              Stay updated with the latest developments in offshore training, 
              new course offerings, and industry news.
            </p>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          {/* Featured Article */}
          <Link
            to={`/news/${newsItems[0].id}`}
            className="block group premium-card overflow-hidden mb-12"
          >
            <div className="grid lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto overflow-hidden">
                <img
                  src={newsItems[0].image}
                  alt={newsItems[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {newsItems[0].category}
                  </span>
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {newsItems[0].date}
                  </span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors">
                  {newsItems[0].title}
                </h2>
                <p className="text-muted-foreground mb-6 line-clamp-3">
                  {newsItems[0].excerpt}
                </p>
                <span className="inline-flex items-center text-accent font-medium">
                  Read more
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.slice(1).map((news) => (
              <Link
                key={news.id}
                to={`/news/${news.id}`}
                className="group premium-card"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={news.image}
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-full">
                      {news.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{news.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {news.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-navy-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            Get the latest news, course updates, and industry insights delivered to your inbox.
          </p>
          <Link to="/contacts">
            <Button className="btn-hero">
              <span className="flex items-center gap-2">
                Subscribe Now
                <ArrowRight className="h-5 w-5" />
              </span>
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default News;
