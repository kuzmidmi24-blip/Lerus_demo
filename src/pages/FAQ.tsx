import { Layout } from '@/components/layout/Layout';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, HelpCircle } from 'lucide-react';

const faqCategories = [
  {
    title: 'General Questions',
    faqs: [
      {
        question: 'What are the ENTRY REQUIREMENTS for courses at Lerus?',
        answer: 'Delegates have to produce original photographic documentation (e.g., Passport) to verify their identity before being allowed to start any course. Employers and individuals applying for training have to recognize that a reasonable standard of fitness is essential. Delegates must be able to support and manage their own body weight, and be able to bend/stretch, and lift/carry to a reasonable level. Any condition that may affect a delegate\'s performance on a course must be disclosed to Lerus instructors. Delegates have to meet and be able to produce proof of prerequisite training requirements as set out for each course. Delegates have to be able to read and understand oral instructions in English.',
      },
      {
        question: 'For some courses, specific experiences are required. How do I qualify?',
        answer: 'A certificate will only be issued after verification of sea time experience and successfully passing the course. Required experience varies by course type and is clearly stated in each course description.',
      },
      {
        question: 'How do I book a course with Lerus Training?',
        answer: 'You can book your training course via this website or call our office. When you place your booking via this website our automated booking system provisionally books a place on the training course of your choice. We will then contact you on the same day (if you book before 5pm local time) or the next day to confirm your booking.',
      },
    ],
  },
  {
    title: 'Booking & Payment',
    faqs: [
      {
        question: 'I am booking the training course for someone else. Whose name do I register it in?',
        answer: 'Register the course in the name of the person who will attend the training. You can provide your contact details as the booking agent or company representative.',
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept bank transfers, credit cards, and company purchase orders for corporate clients. Payment terms and methods are confirmed during the booking process.',
      },
      {
        question: 'What is your cancellation policy?',
        answer: 'Cancellations made 14 days or more before the course start date are eligible for a full refund minus administrative fees. Cancellations within 14 days may be subject to charges. Please contact us for specific terms.',
      },
    ],
  },
  {
    title: 'Certificates & Verification',
    faqs: [
      {
        question: 'How do I verify a certificate issued by Lerus Training?',
        answer: 'You can verify any certificate issued by Lerus Training using our online verification system. Simply enter the certificate number and surname to confirm its authenticity.',
      },
      {
        question: 'How long are certificates valid?',
        answer: 'Certificate validity varies by course type. Most safety certificates are valid for 4-5 years, while DP certificates have different validity periods. Specific validity information is provided with each certificate.',
      },
      {
        question: 'Can I get a replacement certificate?',
        answer: 'Yes, we can issue replacement certificates for a fee. Contact our office with your original training details and identification to request a replacement.',
      },
    ],
  },
  {
    title: 'Training Locations',
    faqs: [
      {
        question: 'Where are Lerus Training centers located?',
        answer: 'We have training centers in 8 countries: Ukraine, Singapore, Indonesia, Malaysia, Bulgaria, Türkiye, Lithuania, and Vietnam. Each center offers a range of courses tailored to regional needs.',
      },
      {
        question: 'Can I transfer my booking to a different location?',
        answer: 'Subject to availability and course offerings at the desired location, transfers may be possible. Contact our booking team to discuss your options.',
      },
    ],
  },
];

const FAQ = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-navy-950">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(185,75%,42%)_0%,transparent_50%)]" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-ocean-surface flex items-center justify-center">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-white/80">
              Find answers to common questions about our training programs, 
              booking process, and certification.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category) => (
              <div key={category.title} className="mb-12">
                <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                  {category.title}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${category.title}-${index}`}
                      className="premium-card px-6 border-none"
                    >
                      <AccordionTrigger className="text-left font-medium text-foreground hover:text-accent py-6">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Still have questions?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our team is ready to help you with any questions about our training programs.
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

export default FAQ;
