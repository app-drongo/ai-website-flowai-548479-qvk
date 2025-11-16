'use client';

import { Star, Quote } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  badge: 'Customer Success Stories',
  title: 'Trusted by marketing teams worldwide',
  description:
    'See how FlowAI is helping marketing managers save time, boost ROI, and streamline their workflows with AI-powered automation.',
  testimonials: [
    {
      name: 'Sarah Mitchell',
      role: 'Marketing Director',
      company: 'HubSpot',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "FlowAI transformed our campaign management completely. We're saving 15 hours per week and our ROI increased by 45%. The no-code setup was a game-changer for our team.",
    },
    {
      name: 'Marcus Chen',
      role: 'VP of Marketing',
      company: 'Salesforce',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'The AI-powered suggestions are incredibly smart. FlowAI identified workflow optimizations we never would have found manually. Our team productivity is through the roof.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Marketing Operations Manager',
      company: 'Mailchimp',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'With 500+ integrations, FlowAI connects everything we use. Setup took minutes, not weeks. Our marketing automation has never been this seamless and powerful.',
    },
    {
      name: 'David Park',
      role: 'Head of Growth Marketing',
      company: 'Shopify',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'FlowAI pays for itself within the first month. The time savings alone are worth it, but the improved campaign performance is the real win. Absolutely essential tool.',
    },
    {
      name: 'Lisa Thompson',
      role: 'Marketing Manager',
      company: 'Zendesk',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        'Finally, a workflow tool that actually understands marketing. The AI suggestions are spot-on, and the interface is so intuitive that our entire team adopted it immediately.',
    },
    {
      name: 'James Wilson',
      role: 'Marketing Director',
      company: 'Slack',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
      rating: 5,
      quote:
        "FlowAI eliminated our manual bottlenecks and gave us back strategic thinking time. The ROI tracking features help us prove marketing's impact to leadership every quarter.",
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-background py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Star className="size-4 fill-primary" />
            <span data-editable="badge">{config.badge}</span>
          </div>

          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
            data-editable="title"
          >
            {config.title}
          </h2>

          <p className="mt-4 text-lg text-muted-foreground" data-editable="description">
            {config.description}
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <Quote className="absolute right-6 top-6 size-8 text-primary/10" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="size-4 fill-primary text-primary" />
                  ))}
                </div>

                <blockquote
                  className="text-base leading-relaxed text-foreground"
                  data-editable={`testimonials[${idx}].quote`}
                >
                  &quot;{testimonial.quote}&quot;
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div className="relative size-12 overflow-hidden rounded-full border-2 border-primary/10">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-foreground"
                      data-editable={`testimonials[${idx}].name`}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-sm text-muted-foreground"
                      data-editable={`testimonials[${idx}].role`}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
